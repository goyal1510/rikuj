# Finance — selected physical v1

Status: documentation design only, 30 November 2026. No SQL/migration or runtime proof. [Specification home](../README.md) · [Shared contracts](../shared-contracts.md) · [Build order](../build-order.md).

R = NOT NULL; C = nullable with the stated conditional/activation guard; O = optional. All six common columns are expanded on every entity/association. Source evidence and actual performance, approval and money remain distinct. Constraint descriptions name the required implementation mechanism; they are not executable SQL.

## Tables

- [finance.estimate_versions](#finance-estimate_versions) — Physical mapping of estimate_version; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md
- [finance.charge_items](#finance-charge_items) — Physical mapping of charge_item; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md
- [finance.bills](#finance-bills) — Physical mapping of bill; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md
- [finance.bill_items](#finance-bill_items) — Physical mapping of bill_item; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md
- [finance.estimate_plan_item_links](#finance-estimate_plan_item_links) — Physical mapping of estimate_plan_item_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md
- [finance.estimate_charge_links](#finance-estimate_charge_links) — Physical mapping of estimate_charge_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md
- [finance.charge_work_links](#finance-charge_work_links) — Physical mapping of charge_work_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md
- [finance.bill_item_charge_links](#finance-bill_item_charge_links) — Physical mapping of bill_item_charge_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md
- [finance.collections](#finance-collections) — Physical mapping of collection; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md
- [finance.payment_allocations](#finance-payment_allocations) — Physical mapping of payment_allocation; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md
- [finance.refund_requests](#finance-refund_requests) — Physical mapping of refund_request; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md
- [finance.refund_decisions](#finance-refund_decisions) — Physical mapping of refund_decision; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md
- [finance.refund_payouts](#finance-refund_payouts) — Physical mapping of refund_payout; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md
- [finance.refund_request_collection_links](#finance-refund_request_collection_links) — Physical mapping of refund_request_collection_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md
- [finance.refund_payout_collection_links](#finance-refund_payout_collection_links) — Physical mapping of refund_payout_collection_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md
- [finance.tariff_versions](#finance-tariff_versions) — One effective source/customer/route-specific tariff release
- [finance.tariff_items](#finance-tariff_items) — One service/product price basis in a release
- [finance.package_versions](#finance-package_versions) — One sourced package/bundle revision and scope
- [finance.package_items](#finance-package_items) — One inclusion/exclusion/quantity basis in a package
- [finance.bill_adjustments](#finance-bill_adjustments) — One approved correction/credit/debit basis linked to an original billed item
- [finance.financial_document_numbers](#finance-financial_document_numbers) — One jurisdiction/purpose-scoped issued document number and period
- [finance.authority_periods](#finance-authority_periods) — One explicitly agreed authority/source-of-truth period for a financial event scope
- [finance.responsibility_portions](#finance-responsibility_portions) — One evidence-backed party responsibility portion for exact bill/item scope
- [finance.source_balance_snapshots](#finance-source_balance_snapshots) — One as-of balance from a named authoritative source
- [finance.balance_reconciliations](#finance-balance_reconciliations) — One compared balance scope with explained differences
- [finance.effect_versions](#finance-effect_versions) — One immutable proposed financial effect revision
- [finance.movement_evidence](#finance-movement_evidence) — One externally claimed/confirmed/failed/reversed money movement
- [finance.allocation_corrections](#finance-allocation_corrections) — One explicit reversal/reapplication of an allocation
- [finance.ledger_accounts](#finance-ledger_accounts) — One effective account in an explicitly selected accounting scope
- [finance.journal_entries](#finance-journal_entries) — One controlled posting or reversing financial event
- [finance.journal_lines](#finance-journal_lines) — One account-side exact amount in a journal
- [finance.bank_transactions](#finance-bank_transactions) — One source bank/card settlement movement, not a patient allocation
- [finance.bank_matches](#finance-bank_matches) — One explained matched portion between bank movement and money evidence
- [finance.cash_handovers](#finance-cash_handovers) — One cashier/custodian transfer and acknowledged amount
- [finance.supplier_invoices](#finance-supplier_invoices) — One supplier-issued claim for payment
- [finance.supplier_invoice_items](#finance-supplier_invoice_items) — One billed supplier item reconciled to receipt
- [finance.period_closes](#finance-period_closes) — One financial scope/period close and its control evidence
- [finance.receivable_items](#finance-receivable_items) — One responsible-party open portion with a documented aging basis
- [finance.statement_versions](#finance-statement_versions) — One issued statement snapshot to a permitted recipient
- [finance.statement_items](#finance-statement_items) — One receivable portion actually included in a statement
- [finance.payment_plan_versions](#finance-payment_plan_versions) — One accepted instalment arrangement version
- [finance.payment_plan_instalments](#finance-payment_plan_instalments) — One scheduled instalment, not actual money
- [finance.disputes](#finance-disputes) — One disputed exact responsibility/charge portion
- [finance.outreach_holds](#finance-outreach_holds) — One effective hold on a defined communication/collection scope
- [finance.supplier_payment_allocations](#finance-supplier_payment_allocations) — One confirmed money portion applied to a supplier invoice
- [finance.close_exceptions](#finance-close_exceptions) — One explicitly retained opening/close discrepancy with accountable resolution

<a id="finance-estimate_versions"></a>

## `finance.estimate_versions`

Physical mapping of estimate_version; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FEV`. **Typed context owner:** yes.

**Canonical input:** [charges-and-billing.md](../../../../domains/clinical-care/dictionary/charges-and-billing.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `estimate_title` | `text` | R | Meaningful priced-scope description. No additional requiredness condition; preserve actual source meaning. |
| `version_label` | `text` | O | Source version designation. No additional requiredness condition; preserve actual source meaning. |
| `estimate_scope_code` | `text` | R | Cumulative/remaining/other explicitly stated amount meaning. No additional requiredness condition; preserve actual source meaning. |
| `estimate_state_code` | `text` | R | Draft/issued/revised/withdrawn source context. No additional requiredness condition; preserve actual source meaning. |
| `priced_scope_note` | `text` | R | What the amount includes/excludes. No additional requiredness condition; preserve actual source meaning. |
| `issued_on` | `date` | O | Source issue date if known. No additional requiredness condition; preserve actual source meaning. |
| `financial_issuer_party_id` | `uuid` | O | `organisation.parties`; Known issuer/creditor, not necessarily treating facility. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.estimate_versions; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |
| `estimate_scope_code_version_id` | `uuid` | R | Pinned code family estimate_scope; code and version either both present or both null. |
| `estimate_state_code_version_id` | `uuid` | R | Pinned code family estimate_state; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a6ae2b331f346a32a6_ck` — primary key: id
- `p_ad7f57e81877b3a941_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_95d88901e47cbabace_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c0bee195f498171beb_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e6cdaba3e8822febf9_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_208fc2e3049f9ca23c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_187709f169f6dbc6ef_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ef67e087a1da549b39_ck` — guard: CODE: estimate_scope_code belongs to estimate_scope at estimate_scope_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_dc89343ce13c71bc4e_ck` — guard: CODE: estimate_state_code belongs to estimate_state at estimate_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e1d62c002e88e8150d_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_9fce10351d718fb982_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_1ad94be7291166ee41_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_ed99a9115d791de4ed_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_e887b3fbdff3a88ff4_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_a1b9d9293a9d8a0995_ck` — check: reference_kind_key = 'finance.estimate_versions'
- `p_ccd253c38bfa11ba97_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_f77006c7c3ff8bd496_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d176e03aa38953ae45_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_9cb0aee8bbfdc8fd93_ck` — guard: Code estimate_scope_code and estimate_scope_code_version_id either both null or same published family estimate_scope; no caller-controlled family.
- `p_7987076a0e3e9ae0d9_ck` — guard: Code estimate_state_code and estimate_state_code_version_id either both null or same published family estimate_state; no caller-controlled family.
- `p_40a4515f8612d88850_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_be25cde2e0b082c3aa_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_151c2c709ffbad4853_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9dc10a3df0f9ef0866_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ae776eb90cf511796e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f08454939edec3564_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1fda6bd7e1c054e2f5_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_73dce9594e0f3114f5_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_06eacb5f6bb323b7d0_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dddfd33d470c429d78_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e51ea58b3b72beef40_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_402b163ef2fb8449f5_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0a5c9d367548999443_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_60c625e0bb57abf113_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c414234647ae15aed7_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_c59dda05185eb23124_ck` — check: estimate_title is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e56479b16a9930b2c_ck` — check: version_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c5f4814e0e1203b286_ck` — check: estimate_scope_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa927fc6e6e1fede5d_ck` — check: estimate_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1c113e81dd850884d0_ck` — check: priced_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0f7aa6ac2e6470497e_ck` — check: issued_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2bd020edabde7d71eb_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f33823c6887779a6d_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4064c21e5875b81b10_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cf6f08de6a86895786_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4795f130c5d431d57a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7e48e766ea4c36637d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_48c737b9466f0012e5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7b43450f96cf11ef67_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_77e496c7e36fd54aa5_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_58f316312f4a9877bf_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_56bb5128cbd6c65137_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a0e618837d084a4bd5_fk` | `data_space_id`, `financial_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bf2f2481d04c733dcb_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d3077c6c146b104cd6_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ea142a720d79b760b5_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_8e3424ee33aa1188b1_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_423340f72a4901fe80_fk` | `estimate_scope_code_version_id`, `estimate_scope_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5bce15ff55e169e0c6_fk` | `estimate_state_code_version_id`, `estimate_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_4bf90ffd3accd70809_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8f3a292c1cc498e5b2_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bab1948eaf0fd47ef2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1d70b86c2ea55835ab_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a8ad3b9d94a07ca700_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_230e0c0ace23aa204c_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_340dff2f6d6b7eb80a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_937092141ccbd5fdc2_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_b4da0a483692767f03_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_56ff74334c52a87400_ix` | `data_space_id`, `financial_issuer_party_id`, `id` | false | financial_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: financial_issuer_party_id |
| `p_2512f451d5568db681_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_44179daebbd44cb344_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-charge_items"></a>

## `finance.charge_items`

Physical mapping of charge_item; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FCI`. **Typed context owner:** yes.

**Canonical input:** [charges-and-billing.md](../../../../domains/clinical-care/dictionary/charges-and-billing.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `charge_description` | `text` | R | Particular stated service/item/package basis. No additional requiredness condition; preserve actual source meaning. |
| `charge_state_code` | `text` | R | Proposed/issued/corrected/void source context, not clinical state. No additional requiredness condition; preserve actual source meaning. |
| `agreed_basis_note` | `text` | R | Agreement/rate/period/scope supporting the amount. No additional requiredness condition; preserve actual source meaning. |
| `quantity` | `numeric(24,8)` | O | Source charging quantity, not presumed performed count. No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `text` | C | Meaning of supplied quantity. Required when the corresponding quantity is supplied; otherwise null. |
| `unit_price` | `numeric(24,6)` | O | Exact stated price per source unit, not inferred. No additional requiredness condition; preserve actual source meaning. |
| `financial_issuer_party_id` | `uuid` | O | `organisation.parties`; Known party asserting the charge. No additional requiredness condition; preserve actual source meaning. |
| `unit_price_currency_code` | `text` | C | Currency of unit_price independently of whether a total is known. Required with unit_price. Paired independently from Amount.currency_code, which remains null if total unknown; no currency/total inferred. |
| `price_unit_description` | `text` | C | Source basis to which unit_price applies, such as one recorded session. Required with unit_price unless the actual quantity_unit already describes the identical price basis. Otherwise preserve the uninterpretable raw price in source evidence, not a guessed structured unit price. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.charge_items; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |
| `charge_state_code_version_id` | `uuid` | R | Pinned code family charge_state; code and version either both present or both null. |

### Constraints and transactional guards

- `p_00821594682c5b382b_ck` — primary key: id
- `p_c05a5bf19ea03876c5_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a9ccaddb9ef5a2501c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8c11bb2922afb9a3a2_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9e0a0743ccfc99e2f1_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e7800435f900c3614c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_546fbd4bf5149880eb_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_baff410ac17ab43ae7_ck` — guard: CODE: charge_state_code belongs to charge_state at charge_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9ca17ba34124b51234_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_96ddc6aba60ceb32be_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_d123bd90678eb5a4d1_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_b493fd8c9e69bc98fa_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_ff58ce962161c0fbed_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_932dc14306f4416ca8_ck` — check: reference_kind_key = 'finance.charge_items'
- `p_a5619be20e9eaa73e9_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_508ebe1f1f138e00cf_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_74ae100ea53b2136d8_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_51dec99ac7d7e80a73_ck` — guard: Code charge_state_code and charge_state_code_version_id either both null or same published family charge_state; no caller-controlled family.
- `p_4c6809187d3810ca8f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_22e36669a7d0bc47eb_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e5e470c9748d84269f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_564d9e3718a376288f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e7e62c701092708db9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7451cfef3d843e744d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_080e0c024c9ba6aebe_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fb2881904807f1f81e_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7d5cb346fe4fbbf71d_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b95ad16d1bdc53274_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b6f51c4eee8072ed5c_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d1f59990fdda5c0e3_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c1d533c650b4671cbc_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_593c3b9967ca406697_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_43d8f76e5a4c53459a_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_9ed464026fb597356f_ck` — check: charge_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a1ae5455afeab16ef8_ck` — check: charge_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d4310491c03f508fe_ck` — check: agreed_basis_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c136d12d7d6ab697e_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_0174b095b2950ffcec_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac4151c7ff5423961a_ck` — check: unit_price is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_bd743ae7183c14d649_ck` — check: unit_price_currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bdbc78d515713d052f_ck` — guard: unit_price_currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_e29c74a6eb644dd871_ck` — check: price_unit_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_91c062a2cc3e9383ef_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c1490e55198dc7dce8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_84bfd547b1dd087bec_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1ec33d581c978b1bf0_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_51a8e6701f57437b4e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f0aa0a9ab5bb86acba_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f0c3bf0c3054c142ed_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_560ad704506eee4fc1_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2f4eeb17674e9e8c37_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_68426a65a5c4ca0897_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_466166f751e4cdb618_fk` | `data_space_id`, `financial_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_39588123e03f7effe4_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3024f7ae15d2a3e91e_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f67d38b8621878e4f1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_038bd34eabcc2703f1_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_b0655bccd1a62c1292_fk` | `charge_state_code_version_id`, `charge_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6e8a6ffa9da59e0a8a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_988b515fc393a900c1_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f0e139e92a5eaab7a2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_773ce4b94882bee5b9_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c80f8228a1d8da782f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_b055db42cd7709b2b2_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a3d7cd535ffa2ff02d_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_4d156342c1b7ef246f_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_6857497c2dc7400d84_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_0174b6c200a688d134_ix` | `data_space_id`, `financial_issuer_party_id`, `id` | false | financial_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: financial_issuer_party_id |
| `p_a9b71693724939ebbc_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_9ed8193a09fbf06002_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-bills"></a>

## `finance.bills`

Physical mapping of bill; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FBB`. **Typed context owner:** yes.

**Canonical input:** [charges-and-billing.md](../../../../domains/clinical-care/dictionary/charges-and-billing.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `patient_record_id` | `uuid` | C | `patient.patient_records`; Locally associated care subject. Required for basis local_linked; may be absent for source-only/unidentified context. |
| `subject_basis_code` | `text` | R | Basis on which this record describes its care subject. Draft values: local_linked, source_only, association_pending, unidentified. |
| `source_subject_ref` | `text` | C | Original external subject reference. Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number. |
| `source_subject_issuer` | `text` | C | Issuer/scope of the original subject reference. Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it. |
| `subject_description` | `text` | C | Source description of a provisional/unidentified subject. Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified. |
| `subject_evidence_version_id` | `uuid` | C | `records.evidence_versions`; Exact original source identifying/describing the subject when no source patient number/issuer is known. For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `bill_reference` | `text` | O | Original bill number, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `bill_issuer_label` | `text` | C | Source issuer if no known party reference. Require issuer party or original label before treating as issued. |
| `bill_issuer_party_id` | `uuid` | O | `organisation.parties`; Known issuing party. No additional requiredness condition; preserve actual source meaning. |
| `bill_state_code` | `text` | R | Draft/issued/amended/void source context. No additional requiredness condition; preserve actual source meaning. |
| `bill_date` | `date` | C | Actual source civil issue date. Required if known at issue; missing source date needs explicit source limitation. |
| `source_limitation_note` | `text` | O | Uncertain/missing original amount/date/issuer context. No additional requiredness condition; preserve actual source meaning. |
| `replaces_bill_id` | `uuid` | O | `finance.bills`; Original document amended/replaced, not a self-link. No additional requiredness condition; preserve actual source meaning. |
| `amount_scope_note` | `text` | R | What the bill total represents. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.bills; immutable. |
| `subject_basis_code_version_id` | `uuid` | R | Pinned code family subject_basis; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |
| `bill_state_code_version_id` | `uuid` | R | Pinned code family bill_state; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2507339cd97d455af2_ck` — primary key: id
- `p_b99219d6a670174df1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_6cef182cc426dd659d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_80c69c769f90c128a7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f70698ffc877f4b01c_ck` — guard: CODE: subject_basis_code belongs to subject_basis at subject_basis_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_357491a8815c913609_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3e1567e60491482b70_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3c308a72b9ab9bd939_ck` — guard: CODE: bill_state_code belongs to bill_state at bill_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0880ddd29def2a33ba_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_9bf2f2af7b2e0fe73e_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_4c7cfc85982366ff02_ck` — guard: INHERITED Subject: patient_record_id: Required for basis local_linked; may be absent for source-only/unidentified context.; subject_basis_code: Draft values: local_linked, source_only, association_pending, unidentified.; source_subject_ref: Required only when that original subject reference actually exists; source_only may instead use a meaningful description with issuer or exact source evidence. Never invent a patient number.; source_subject_issuer: Required with source_subject_ref. For description-only source_only context, require issuer or exact subject evidence/source locator; preserve unknown issuer rather than fabricate it.; subject_description: Required for unidentified, source_only without an original subject reference, or pending association lacking the issuer/reference pair. A named source subject is not thereby unidentified.; subject_evidence_version_id: For description-only source_only require issuer or this exact evidence basis. An evidence_version record can use its own storage_object_id/source_locator/narrative source instead of a self-link. Optional otherwise.
- `p_da678d62ff37f664b9_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_ad96a87ba4160a3ca5_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_f6e697d445aaeaf35d_ck` — check: reference_kind_key = 'finance.bills'
- `p_79183860efa8c98198_ck` — guard: Code subject_basis_code and subject_basis_code_version_id either both null or same published family subject_basis; no caller-controlled family.
- `p_33e32d28bb6e2e4012_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_34037c3a46d651e8b9_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_4a1f9aae9b9de2cbaa_ck` — guard: Code bill_state_code and bill_state_code_version_id either both null or same published family bill_state; no caller-controlled family.
- `p_d2e8fc7eda0633ebbb_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d519842465d3f8e914_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a54c9294b9cf65edc0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ec1233851b20cc89d_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cf99733408566ae096_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_13bf129a643d4fd887_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e85a3f10ca2d73680_ck` — check: subject_basis_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c924016950b8a8e3fc_ck` — check: source_subject_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d49d9ae482c6ba0330_ck` — check: source_subject_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_17f9790a1e5245ce68_ck` — check: subject_description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5507cdce633b403c0d_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dbd7a1eb5989ec4f0f_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_51ebe2a357b4383bd4_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_f6487bf8aec5aa9746_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a586ed8e99a58d70f_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_ec444bbe3cf3e16c0a_ck` — check: bill_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7a69951699f5396b3c_ck` — check: bill_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_df606c20df5161fd60_ck` — check: bill_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6879116d105a7fb2ad_ck` — check: bill_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f6195ac32a48d69c56_ck` — check: source_limitation_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4b51cc6b21c7dce971_ck` — check: amount_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bf206064bbef93bf8e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3c74a00afaf6f09b20_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ae3664253f3449575e_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b8a7e7e47c015fd6c7_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b648dec243db821b13_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c73e00498bfcefcb18_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9e8dea290d4a3f898b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d01dbd4516fbbeb720_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c00345c33ed0b9b65d_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6dab7826f4c89739d4_fk` | `data_space_id`, `subject_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e4fd3513e1c980a507_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_346d9400105b4cf869_fk` | `data_space_id`, `bill_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3d07e860c12f06f634_fk` | `data_space_id`, `replaces_bill_id` | [finance.bills](07-finance.md#finance-bills) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_70331500fcc5b5bedd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f461892a5e97c172c0_fk` | `subject_basis_code_version_id`, `subject_basis_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_bb3421bea7526c4147_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_82c038dd45e48cd35b_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a7441cdb8b3adceb13_fk` | `bill_state_code_version_id`, `bill_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_60457bb31f21c6f05c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4c9b172b6cc5bc341f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_df5d64415686dd2164_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_0b6baa0d1098732573_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_636d6c136628a81eb2_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_aeb3a5f41ded4a70d3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_4257276a61594a24f2_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1f02970ee873713a1a_ix` | `data_space_id`, `subject_evidence_version_id`, `id` | false | subject_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: subject_evidence_version_id |
| `p_5ab7ca0d3b5c7de7e6_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_66a888a65fe8bcfac8_ix` | `data_space_id`, `bill_issuer_party_id`, `id` | false | bill_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: bill_issuer_party_id |
| `p_0d82155c82935f0054_ix` | `data_space_id`, `replaces_bill_id`, `id` | false | replaces_bill_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: replaces_bill_id |
| `p_b9a706ce3d69de42ca_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_d5edcde99dd528d48e_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-bill_items"></a>

## `finance.bill_items`

Physical mapping of bill_item; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FBI`. **Typed context owner:** yes.

**Canonical input:** [charges-and-billing.md](../../../../domains/clinical-care/dictionary/charges-and-billing.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `bill_id` | `uuid` | R | `finance.bills`; Owning bill. No additional requiredness condition; preserve actual source meaning. |
| `description` | `text` | R | Original line/portion description. No additional requiredness condition; preserve actual source meaning. |
| `line_reference` | `text` | O | Source line designation. No additional requiredness condition; preserve actual source meaning. |
| `quantity` | `numeric(24,8)` | O | Actual supplied billing quantity. No additional requiredness condition; preserve actual source meaning. |
| `quantity_unit` | `text` | C | Unit for supplied quantity. Required when the corresponding quantity is supplied; otherwise null. |
| `responsibility_basis` | `text` | O | Source-supported party/portion basis, not inferred patient debt. No additional requiredness condition; preserve actual source meaning. |
| `responsible_party_id` | `uuid` | O | `organisation.parties`; Known relevant funding party if source establishes it. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.bill_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |

### Constraints and transactional guards

- `p_ee2316e0681869689c_ck` — primary key: id
- `p_e28a1f0876288629d5_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ef2e26380301f0d390_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_0295f280b585a226e5_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_8e108f451a35b14b2d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bac05babc3a9a5f764_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cc74eda0da87ee3a47_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_e5c8df85d089f7b77d_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_9f394f488106a7984d_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_b80938d5bdefc213e9_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_2fe64361af1c601623_ck` — check: reference_kind_key = 'finance.bill_items'
- `p_4281b1ba6734e23441_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c33681899367a166d8_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_7ed6d31bc76f4bd620_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_51d5fe3f0101bbf483_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cc5190364fe32d7179_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a9f15cb6fe54416b2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4763717040b9e075a8_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_154042c9ec18bd3c5d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e9a7800acafcaf1be9_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e36de8da9b0d630de_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_632ddac5c4796c685c_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_97224f7e7a796e6d5b_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_20da7d5af6b68188b2_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_acdaa038688b71da5f_ck` — check: description is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd17c237e660091cca_ck` — check: line_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b1cbd290b508b734c4_ck` — check: quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_209ae4389a0606d916_ck` — check: quantity_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d8701015af3ede5dd5_ck` — check: responsibility_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_82fabe530442fb4243_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ff0cb90ea352d12686_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fb6753f598d83819b7_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_efe1a0b9febf400d6f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d5f6900b369b1024e3_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a621a7650ecf8c91ab_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7a057f1668c4ab636c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8604ff273a1f915396_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_31b839d608ea1f0f99_fk` | `data_space_id`, `bill_id` | [finance.bills](07-finance.md#finance-bills) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c655b1fc803361f616_fk` | `data_space_id`, `responsible_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c52ebb5c8d1cb29e5d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f3e4e35c547a077fa8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_6eaf05172302d7bfee_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6ef8e06e516c3be3df_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2fde684672cf07fea4_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_ac2732ac07dc43b8b3_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_f659540476dff01399_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_39d5c903e521d60288_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_78d587ddde3c6197b4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b4d2aa797fef1ecd03_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_b87cdcb2ff85151308_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_e16b72325f669cd450_ix` | `data_space_id`, `bill_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: bill_id |
| `p_eb83b3e35cc5da66f8_ix` | `data_space_id`, `responsible_party_id`, `id` | false | responsible_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: responsible_party_id |
| `p_7b90f4ca905a68e1e8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-estimate_plan_item_links"></a>

## `finance.estimate_plan_item_links`

Physical mapping of estimate_plan_item_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FEPIL`. **Typed context owner:** yes.

**Canonical input:** [charges-and-billing.md](../../../../domains/clinical-care/dictionary/charges-and-billing.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `estimate_version_id` | `uuid` | R | `finance.estimate_versions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `plan_item_version_id` | `uuid` | R | `clinical.plan_item_versions`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `pricing_scope_code` | `text` | R | Item-specific/grouped/included/unknown source meaning. No additional requiredness condition; preserve actual source meaning. |
| `quoted_amount` | `numeric(24,6)` | O | Source-stated amount for this scope, not inferred split. No additional requiredness condition; preserve actual source meaning. |
| `currency_code` | `text` | C | Currency of quoted_amount. Required with quoted_amount; compatible with estimate. |
| `priced_scope_note` | `text` | R | Which intended work/period is priced or included. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.estimate_plan_item_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `pricing_scope_code_version_id` | `uuid` | R | Pinned code family pricing_scope; code and version either both present or both null. |

### Constraints and transactional guards

- `p_cb33508818d624b50b_ck` — primary key: id
- `p_878463ec0fa9e52f1a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f9b4693cc8cb338de6_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b5dc107f1d84778e12_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_29650c597a2f9d4984_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_17ed931b90985e154f_ck` — guard: CODE: pricing_scope_code belongs to pricing_scope at pricing_scope_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_aef6cd3ef6f92d0fda_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_2663c37f03f230689c_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_a0fc9b08fdc40c7154_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_368c4bcdbf2563606a_ck` — check: reference_kind_key = 'finance.estimate_plan_item_links'
- `p_e328b9318c506e0aef_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e7e89017363681a34c_ck` — guard: Code pricing_scope_code and pricing_scope_code_version_id either both null or same published family pricing_scope; no caller-controlled family.
- `p_6d08e593146767820f_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ea124f6a6b4adaca39_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_be5783c5df706571b0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c60c8703e9445f14a2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6a6a7ca8242600a165_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_259b304ead33d1acbe_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ec00b0e2a614d29f5_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_522adb679523ab61de_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_760f4b268890145425_ck` — check: pricing_scope_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b518f31a236c20972a_ck` — check: quoted_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c10bf44deabc053390_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ddbe051cb39fd9a360_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_0866eca4a1d3c18a6e_ck` — check: priced_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_99924ed0e64f50cf82_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2071d6befaa984a8b1_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_231532a81891cc9852_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_27bd1860dc2727a72e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a945834d0100b7d5ad_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ac34ef52fee8ae6c73_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1271f96abcecdd4c25_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4225df4755a154edf9_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_56e9964d8037910ad8_fk` | `data_space_id`, `estimate_version_id` | [finance.estimate_versions](07-finance.md#finance-estimate_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7efa53f387bf72f984_fk` | `data_space_id`, `plan_item_version_id` | [clinical.plan_item_versions](03-clinical.md#clinical-plan_item_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_56f02361668f20eb64_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7346a6ba4a01c6a555_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ca4ee1fe4c85718304_fk` | `pricing_scope_code_version_id`, `pricing_scope_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_8ddc963f268b5012cd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_16d14ad2acbf1abf6f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_eabd9084bb5dfacf23_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6e90de9801a2cb91d2_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b7b598922a1f5f9c06_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_02fbbb01676b4eb98f_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3ee9871f1e85ebb0b3_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_83e946eeb858005d84_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_a150a04cf58dfbec01_ix` | `data_space_id`, `estimate_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: estimate_version_id |
| `p_075577dabfc7b7c306_ix` | `data_space_id`, `plan_item_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_item_version_id |
| `p_17bfb08b300dc7bb1b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-estimate_charge_links"></a>

## `finance.estimate_charge_links`

Physical mapping of estimate_charge_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FECL`. **Typed context owner:** yes.

**Canonical input:** [charges-and-billing.md](../../../../domains/clinical-care/dictionary/charges-and-billing.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `estimate_version_id` | `uuid` | R | `finance.estimate_versions`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `charge_item_id` | `uuid` | R | `finance.charge_items`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `pricing_relationship_note` | `text` | R | Proposal versus actual charge scope and source basis. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.estimate_charge_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_9a6beb0c9e73ff0bd3_ck` — primary key: id
- `p_e2e4c44143bec0778d_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ab048080a49cb23451_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_487be775a8a83a42e0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_05a1481cdcc47c15af_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2114ee48d23176ef73_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_17e5e4c98c4c7b2bb0_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_d5775e442a76d8dab5_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_140ee354ff711d5b67_ck` — check: reference_kind_key = 'finance.estimate_charge_links'
- `p_08a2e95a46ccab2d22_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_4704987e02a905a36a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fe78fa32cf9c68c79d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_48c9bf72f4b03a5315_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_230e2131aac45db40c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b3a477e9b49b4606d7_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03bae88abb4864873d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a7d7ab3ff5e28618b_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_500caeccaa40729b66_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1b09cf327cbda653ff_ck` — check: pricing_relationship_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3eb3ca52800a88085c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_00a41465624cc6163f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ecf5c39699ae1f5754_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_896e2924c738f3f452_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_453e9b06b71e3e651a_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8673e683f4feba35a1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9cb3e234fceb6632d9_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d5ff5116e26f709ddf_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e64f6ea0a1578cac36_fk` | `data_space_id`, `estimate_version_id` | [finance.estimate_versions](07-finance.md#finance-estimate_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_42fa8a556b9189ff57_fk` | `data_space_id`, `charge_item_id` | [finance.charge_items](07-finance.md#finance-charge_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d45cb31608b06a4088_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bdf40372ad45607f53_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6c7fa9637884d5e2f9_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_a00de5caad1c301897_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_23c4b5d24d974ae97c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2de8b2d1bbaf24c8c3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_82f3938de95462d80b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e38ebfa17cddf505e7_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9de423f2b839b50b1b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_164a98d73c6ba8631f_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_cf2373024a098cab87_ix` | `data_space_id`, `estimate_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: estimate_version_id |
| `p_b367f5870a862a5e1e_ix` | `data_space_id`, `charge_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: charge_item_id |
| `p_998d675a5139643d67_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-charge_work_links"></a>

## `finance.charge_work_links`

Physical mapping of charge_work_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FCWL`. **Typed context owner:** yes.

**Canonical input:** [charges-and-billing.md](../../../../domains/clinical-care/dictionary/charges-and-billing.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `charge_item_id` | `uuid` | R | `finance.charge_items`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `performed_work_id` | `uuid` | R | `clinical.performed_works`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `supported_scope_note` | `text` | R | Item/session/package portion actually supported. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.charge_work_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_831b25bc27aab775fb_ck` — primary key: id
- `p_84706af25b9b0df5a7_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8ab2097568e86d2c35_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_cd6b2b44f6a34cd00d_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_201cc6892fd27fec85_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_404a747affa9ecb43f_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_dbd2bff1a3b2b274b9_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_511b6be575a3c7d6c7_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_48626c61705bb0e170_ck` — check: reference_kind_key = 'finance.charge_work_links'
- `p_3703b920d51ac0d5f3_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_3270eed0072abcc0ff_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ee119a60ba24891fb5_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d1239d1a0aa1d9d631_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67a540a4eececfcd48_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_675301ebddee71f7f7_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_338f634649df15112f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3063d8f9139bdeb47c_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c9f23ebb300fde1bd3_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd564e569d9778f814_ck` — check: supported_scope_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b93ddd947234f6d79f_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c60acdafe0dd3db292_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4307dfca436ae49fb1_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d5f834be57a1f653c6_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_578ed745c8e2e17085_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_48e5d3977746268822_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b4b83af51f0c03928d_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_62fca46410b2ba9ef8_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_128ee9ba6b35537c9e_fk` | `data_space_id`, `charge_item_id` | [finance.charge_items](07-finance.md#finance-charge_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_03236931fc2bf8a3fe_fk` | `data_space_id`, `performed_work_id` | [clinical.performed_works](03-clinical.md#clinical-performed_works) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_504493e38160d81d35_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2625a0bace97bfcd0d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ee88f0c6dfc3921bf5_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_775815301d785ca06c_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9dc1c96db08a165518_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_acb72a24ed8e313749_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0f30da8e71c5420d58_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_89c1a3bed508a90202_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_1cbdbf953e0641e86b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3f3e1b151ca7263f97_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_fb9833e54df4bd76a4_ix` | `data_space_id`, `charge_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: charge_item_id |
| `p_1bf85b6e8c2f385bbe_ix` | `data_space_id`, `performed_work_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: performed_work_id |
| `p_5823077869707222c8_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-bill_item_charge_links"></a>

## `finance.bill_item_charge_links`

Physical mapping of bill_item_charge_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/charges-and-billing.md

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FBICL`. **Typed context owner:** yes.

**Canonical input:** [charges-and-billing.md](../../../../domains/clinical-care/dictionary/charges-and-billing.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `bill_item_id` | `uuid` | R | `finance.bill_items`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `charge_item_id` | `uuid` | R | `finance.charge_items`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `association_kind_code` | `text` | R | Evidence reference or explicitly apportioned amount. No additional requiredness condition; preserve actual source meaning. |
| `attributed_amount` | `numeric(24,6)` | C | Source-supported split amount, not a guessed allocation. Required only when association_kind explicitly apportions money. |
| `currency_code` | `text` | C | Currency of attributed_amount. Required with attributed_amount; compatible with bill/charge. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.bill_item_charge_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `association_kind_code_version_id` | `uuid` | R | Pinned code family bill_charge_association; code and version either both present or both null. |

### Constraints and transactional guards

- `p_d032d537840870289f_ck` — primary key: id
- `p_401f772c20f47d2a1e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_81f7e73cb11feb2da6_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a0988d48961de59ca3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_57f91f67b86135bfe0_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_524d58c7e510bf49c0_ck` — guard: CODE: association_kind_code belongs to bill_charge_association at association_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_de969f233e10859e50_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_5e4befc10ffe45cfff_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_0867bed4e71474de8e_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_8c3e40966bacc0e6bb_ck` — check: reference_kind_key = 'finance.bill_item_charge_links'
- `p_7f86048463d08efb60_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_de2f2f64411c1441e3_ck` — guard: Code association_kind_code and association_kind_code_version_id either both null or same published family bill_charge_association; no caller-controlled family.
- `p_f7cfc498beb4c3644b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_277131f73e58a7d782_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_05dc6ab86dbf7089b9_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3b17a5b61dbb74be50_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ed952e88d66b669b6_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5013f817ea16ca8e12_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_af4621aae7bd904319_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_313c7d498abd950ffe_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b66258a5cfa34f906c_ck` — check: association_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6aa636ce1b27d001ac_ck` — check: attributed_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_54e52a8a1df6ca22f5_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a7c696321fc4e3531e_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_b174a7667412e36c6d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2a98e40edcb793b4bc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_efb76a4600e744ee59_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_70b12765b8770365a9_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2280bab4e416dc6a18_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9efc7c6b2e16ff82ae_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d43062939d8a6dbcca_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6659bfaabc0706a222_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a9ad3b2a9a30c10818_fk` | `data_space_id`, `bill_item_id` | [finance.bill_items](07-finance.md#finance-bill_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4cc7d9bcf375b362ff_fk` | `data_space_id`, `charge_item_id` | [finance.charge_items](07-finance.md#finance-charge_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_541373c2ba8a076d67_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_541fe63d4f5c756bb2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_98345206f9787a072f_fk` | `association_kind_code_version_id`, `association_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_3193c0fe6233cdda57_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_df80112ad34c7fca20_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_229d96d593e7fc03a8_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_9f66c7d3264bb2fc1e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_92a963d22e4a2d9f48_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_2c944c3828395907ff_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b286a95539f271c344_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_87cd3262bb598dc2a1_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_1ff635ebb9aff5e576_ix` | `data_space_id`, `bill_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: bill_item_id |
| `p_85c56fab5eef2962a0_ix` | `data_space_id`, `charge_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: charge_item_id |
| `p_91bb0d2476cc7fced4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-collections"></a>

## `finance.collections`

Physical mapping of collection; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FCC`. **Typed context owner:** yes.

**Canonical input:** [collections-and-refunds.md](../../../../domains/clinical-care/dictionary/collections-and-refunds.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `event_time_kind_code` | `text` | R | Precision/meaning of this recorded event time. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `timestamptz(6)` | C | Exact event instant or interval start. Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `timestamptz(6)` | O | Recorded interval end. If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `date` | C | Source civil date when exact event time is unknown. Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | O | Source/display time-zone context where known. UTC instant and original local date remain distinct; no India/US assumption. |
| `reported_event_text` | `text` | C | Original partial/date-range or uncertain timing statement. Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Why event timing is not known. Required for unknown; audit timestamps do not fill this gap. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `collection_kind_code` | `text` | R | Payment/advance or stated original collection purpose. No additional requiredness condition; preserve actual source meaning. |
| `realisation_state_code` | `text` | R | Asserted/pending/confirmed/failed/reversed source state. No additional requiredness condition; preserve actual source meaning. |
| `receiving_party_id` | `uuid` | O | `organisation.parties`; Known creditor/recipient business. No additional requiredness condition; preserve actual source meaning. |
| `receiving_party_label` | `text` | C | Original recipient when no party association. Required before confirmed financial use if receiving_party_id is absent; unresolved source stays unverified. |
| `paid_by_party_id` | `uuid` | O | `organisation.parties`; Known actual funding party, not automatically patient. No additional requiredness condition; preserve actual source meaning. |
| `paid_by_label` | `text` | O | Original payer statement if known. No additional requiredness condition; preserve actual source meaning. |
| `receipt_reference` | `text` | O | Institution-issued receipt reference. No additional requiredness condition; preserve actual source meaning. |
| `transaction_reference` | `text` | O | Distinct external movement reference. No additional requiredness condition; preserve actual source meaning. |
| `confirmation_evidence` | `text` | C | Actual realisation evidence. Required when confirmed; receipt/reference alone not independent confirmation. |
| `unmatched_reason` | `text` | O | Why bill/payer/subject allocation remains unresolved. No additional requiredness condition; preserve actual source meaning. |
| `payment_method_code` | `text` | R | Cash/transfer/card/cheque/other/unknown source method; no network rule selected. No additional requiredness condition; preserve actual source meaning. |
| `transaction_reference_issuer` | `text` | C | Source bank/payment-provider scope of transaction_reference. Required when transaction_reference supplied; if originally unknown, preserve source limitation and never use it as globally unique proof. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.collections; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |
| `collection_kind_code_version_id` | `uuid` | R | Pinned code family collection_kind; code and version either both present or both null. |
| `realisation_state_code_version_id` | `uuid` | R | Pinned code family realisation_state; code and version either both present or both null. |
| `payment_method_code_version_id` | `uuid` | R | Pinned code family payment_method; code and version either both present or both null. |
| `authority_period_id` | `uuid` | C | `finance.authority_periods`; Required for locally posted effect; original outside claim may lack local posting authority. |
| `source_event_key` | `text` | C | Required for actual posting; scoped event identity, not content-only deduplication. |
| `journal_entry_id` | `uuid` | C | `finance.journal_entries`; Exact realised local posting when ledger is authoritative; absent for source-follow-up-only context. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c3e6a27931dbb53467_ck` — primary key: id
- `p_de80a0af1f43b896b8_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_8d4797d728c79530d4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4ffe98cf6a400089e9_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_05de258115c0f3dc30_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0344650b340e41e0a9_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_bc79cc8e113d0541b5_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2752da504599959b45_ck` — guard: CODE: collection_kind_code belongs to collection_kind at collection_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a06682ad7cabb46270_ck` — guard: CODE: realisation_state_code belongs to realisation_state at realisation_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_59243366a0eb6f7de3_ck` — guard: CODE: payment_method_code belongs to payment_method at payment_method_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1e7fa2136a30025c71_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_1906496c53d301777b_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_3ae706cca7e8b719bb_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_35166907151b9db066_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_edf4d7a43691cd69ea_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_5d9dc4075d66da3791_ck` — check: reference_kind_key = 'finance.collections'
- `p_3fd6d4292a7e644245_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_441b79c86df96522be_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_ef1dc85fee8a8b5b4f_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_a714a559feb17b2fd8_ck` — guard: Code collection_kind_code and collection_kind_code_version_id either both null or same published family collection_kind; no caller-controlled family.
- `p_b063d6303e6e0cedfe_ck` — guard: Code realisation_state_code and realisation_state_code_version_id either both null or same published family realisation_state; no caller-controlled family.
- `p_c23ee527c43961008a_ck` — guard: Code payment_method_code and payment_method_code_version_id either both null or same published family payment_method; no caller-controlled family.
- `p_12b908e39cd5437e9b_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_69c1b32f1de2279d4e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ad5ac1c54caeace673_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b62f706c4bdfed2905_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f0cd0008de0b230b62_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_abc7df417939d4cfa1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dfbd9b29906f53e14f_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60f9762bdd314c9bd2_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2c81eb44d88a3b3ede_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_21d8c4423359fe3d9a_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e1e8fbf2a6c6c77482_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ccfc80fe7282604c13_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dab7cbcfdc1f6026ed_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e32e89a693248ca123_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_40aad6aa424fe46e7d_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4a2ced17ce7ed8a669_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_e281cde59b9c78b572_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c42279daeb00d48ae7_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_e2c7dbda261bbe1b1e_ck` — check: collection_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_19609fff8dd01077ae_ck` — check: realisation_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_56236b9c56d2010d08_ck` — check: receiving_party_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f6dfc3161a4e603e7_ck` — check: paid_by_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_093e3719a3ed82d1de_ck` — check: receipt_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58ad60ba44601c7e03_ck` — check: transaction_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7d6e53a470d8ae4e40_ck` — check: confirmation_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2bf87170505249cf21_ck` — check: unmatched_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8a740a046c617799db_ck` — check: payment_method_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aeb7f4f12704d897ef_ck` — check: transaction_reference_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_27c8289880b223f2b2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aaefb1428eb5647bc7_ck` — check: source_event_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_354bfe8d68851bfdd4_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4dd42120b06bbe58dc_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8107d4a11c51bb3081_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7b45fc709b518ab197_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0af0d1d9b1ed6d10ed_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d232f7bb7e989c8d34_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_6b53749fe73beaf050_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f5961916cf43845e32_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1e34391715eca3b67a_fk` | `data_space_id`, `receiving_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ccc7915fdf15d36545_fk` | `data_space_id`, `paid_by_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_15e1c3a568df11fe3f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0633eb0f0706351d12_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_92aec25fd86f127b51_fk` | `data_space_id`, `journal_entry_id` | [finance.journal_entries](07-finance.md#finance-journal_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1c1874184d2e782287_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_9d845fa0c18c14a8cf_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_79ba0d41426a720714_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_da1c555139cc2e0dfb_fk` | `collection_kind_code_version_id`, `collection_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_6965cef1b34cef4849_fk` | `realisation_state_code_version_id`, `realisation_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_267fda0f15c34509dc_fk` | `payment_method_code_version_id`, `payment_method_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ec12d09a8daeb1917a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d712e7d27a59781c9a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d172f682957e6b8544_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4432db8b99fe8941b6_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b137082cdee5230f49_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3957d9cc017df799ba_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_04853165f6038823ac_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1e37e75854e43afbdc_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_0d66b7c1f408c151d2_ix` | `data_space_id`, `receiving_party_id`, `id` | false | receiving_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: receiving_party_id |
| `p_48f8f1fb84a52ad070_ix` | `data_space_id`, `paid_by_party_id`, `id` | false | paid_by_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: paid_by_party_id |
| `p_d1d3fee8f900eef87a_ix` | `data_space_id`, `authority_period_id`, `id` | false | authority_period_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_87a32ee5ff47a77e1c_ix` | `data_space_id`, `journal_entry_id`, `id` | false | journal_entry_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: journal_entry_id |
| `p_480b97c0e29b091a85_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-payment_allocations"></a>

## `finance.payment_allocations`

Physical mapping of payment_allocation; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FPA`. **Typed context owner:** yes.

**Canonical input:** [collections-and-refunds.md](../../../../domains/clinical-care/dictionary/collections-and-refunds.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `collection_id` | `uuid` | R | `finance.collections`; Original collection being applied. No additional requiredness condition; preserve actual source meaning. |
| `bill_id` | `uuid` | R | `finance.bills`; Bill receiving application. No additional requiredness condition; preserve actual source meaning. |
| `bill_item_id` | `uuid` | O | `finance.bill_items`; Item-level detail only when supported. No additional requiredness condition; preserve actual source meaning. |
| `allocation_state_code` | `text` | R | Proposed/confirmed/reversed/corrected source meaning. No additional requiredness condition; preserve actual source meaning. |
| `allocation_basis` | `text` | R | Evidence for intended application and party/currency scope. No additional requiredness condition; preserve actual source meaning. |
| `applied_at` | `timestamptz(6)` | O | Actual application time if known. No additional requiredness condition; preserve actual source meaning. |
| `corrects_allocation_id` | `uuid` | O | `finance.payment_allocations`; Prior application corrected, preserving original context. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.payment_allocations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |
| `allocation_state_code_version_id` | `uuid` | R | Pinned code family allocation_state; code and version either both present or both null. |
| `authority_period_id` | `uuid` | C | `finance.authority_periods`; Required for locally posted effect; original outside claim may lack local posting authority. |
| `source_event_key` | `text` | C | Required for actual posting; scoped event identity, not content-only deduplication. |
| `journal_entry_id` | `uuid` | C | `finance.journal_entries`; Exact realised local posting when ledger is authoritative; absent for source-follow-up-only context. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_472e116a00f39b2c1e_ck` — primary key: id
- `p_15d2adddf9eb6a9eb8_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c15a2598b5cc29d566_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f9b8a2100045e99fad_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5afaf1134a2daf67e2_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_37fe83a13295c03124_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6903e7b921cbc86976_ck` — guard: CODE: allocation_state_code belongs to allocation_state at allocation_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_180e5eff0de1368d3d_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_2a618fbe1f66e9c55c_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_d62bad102e8aa2abe0_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_71200a6d43b6cdc4e2_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_38a0a5cd08000dbeac_ck` — check: reference_kind_key = 'finance.payment_allocations'
- `p_6835d566481b8397f4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c75ec5c37b14ddb700_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_f0e82f795fcf145ae1_ck` — guard: Code allocation_state_code and allocation_state_code_version_id either both null or same published family allocation_state; no caller-controlled family.
- `p_4ffba75bee009dde80_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3a2cddf49cae616a78_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d33c16d992e2f8e9bb_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_590ca759b821d30a4e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d335e6838f3cc7dee9_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_719874ed0c940a8363_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ac9d05db2ca123191_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a089034409ff5076a4_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_382edaef388ca38f8f_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_1eb9139d8da0a9fea4_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1301ddd385306d550b_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_d4c877066d6890735d_ck` — check: allocation_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a5c0d63acd46971c30_ck` — check: allocation_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_344e670c994035b9b7_ck` — check: applied_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3fa196cca392dd24c8_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a8812b4b56d163bf0b_ck` — check: source_event_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_900c6d9d48ae178ee7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2b7c262b1440b14070_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6e615752be6674ea1c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2f1844a2fbde9bd4ab_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e24aa9ba4c6d2392d4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e8c076fc93742da41f_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_28be0bd9425c4677b5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c5b8ea670b506fb885_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1bec28e092a6be43d2_fk` | `data_space_id`, `collection_id` | [finance.collections](07-finance.md#finance-collections) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cca3d5fb7f01683e9d_fk` | `data_space_id`, `bill_id` | [finance.bills](07-finance.md#finance-bills) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_424edef27dcb085ad3_fk` | `data_space_id`, `bill_item_id` | [finance.bill_items](07-finance.md#finance-bill_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d75a9f02366e6f4e30_fk` | `data_space_id`, `corrects_allocation_id` | [finance.payment_allocations](07-finance.md#finance-payment_allocations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ba5eeca420a107c51b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_346f4aa3d3b6b5d924_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0a665452ecd81dd366_fk` | `data_space_id`, `journal_entry_id` | [finance.journal_entries](07-finance.md#finance-journal_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9b70e22954af3c6d79_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_11f40feea05f85eb98_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_adc478d88568b643ff_fk` | `allocation_state_code_version_id`, `allocation_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_b98cea8fd99aa9e81f_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_736c32e4c1ae69ad09_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_41eed3d7325d5e34fb_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_a85b8ef6c5f0cacd9b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_246e034f4afe0440bd_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_d03484156424cccd6b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_aadbc107145a8e3bd1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a13ac33db8f088daca_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_b65d34ffd852ccf83e_ix` | `data_space_id`, `collection_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: collection_id |
| `p_ff831ce008f544aafc_ix` | `data_space_id`, `bill_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: bill_id |
| `p_4f1120283017916c2b_ix` | `data_space_id`, `bill_item_id`, `id` | false | bill_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: bill_item_id |
| `p_ca1e62783f60c7b8d8_ix` | `data_space_id`, `corrects_allocation_id`, `id` | false | corrects_allocation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: corrects_allocation_id |
| `p_37055f40e9bca096a5_ix` | `data_space_id`, `authority_period_id`, `id` | false | authority_period_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_4781720577a6080059_ix` | `data_space_id`, `journal_entry_id`, `id` | false | journal_entry_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: journal_entry_id |
| `p_12fce45a30664ce30b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-refund_requests"></a>

## `finance.refund_requests`

Physical mapping of refund_request; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FRR`. **Typed context owner:** yes.

**Canonical input:** [collections-and-refunds.md](../../../../domains/clinical-care/dictionary/collections-and-refunds.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `request_state_code` | `text` | R | Draft/submitted/withdrawn/unknown source context. No additional requiredness condition; preserve actual source meaning. |
| `reason_text` | `text` | R | Actual stated refund reason. No additional requiredness condition; preserve actual source meaning. |
| `requester_person_id` | `uuid` | O | `identity.persons`; Known applicant. No additional requiredness condition; preserve actual source meaning. |
| `requester_label` | `text` | C | Source applicant if not locally known. Require known requester/stating person or meaningful original label/explicit source uncertainty; never invent a local person. |
| `proposed_payee_label` | `text` | O | Requested recipient, not established entitlement. No additional requiredness condition; preserve actual source meaning. |
| `requested_on` | `date` | O | Actual request date if known. No additional requiredness condition; preserve actual source meaning. |
| `supporting_evidence_note` | `text` | O | Original bills/receipts/source documentation. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.refund_requests; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |
| `request_state_code_version_id` | `uuid` | R | Pinned code family refund_request_state; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a512bd6127c2388a72_ck` — primary key: id
- `p_cf0c6196a162ad9d86_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_989bf91f2c72cffd9c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b7776e3e338a39a476_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_cea668cfad7639b625_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4d5227780f1d7ccc01_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f04ca6acc142412617_ck` — guard: CODE: request_state_code belongs to refund_request_state at request_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7e92183cb32d6a222a_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_9b6fb84824216411bc_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_f7343b9872d82998c7_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_3401504cc25a87b75d_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_3ecc4706e62815b5cd_ck` — check: reference_kind_key = 'finance.refund_requests'
- `p_d5cea4fb0c3b03e4fe_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_68b0126c47876cbe67_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_9ab558c90618711a74_ck` — guard: Code request_state_code and request_state_code_version_id either both null or same published family refund_request_state; no caller-controlled family.
- `p_1e25cdd1c737ad8e88_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_37055ae5d3e78916b1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9761b8d2317488abab_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e9ad8ddd03ce6ebca_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0c487ac560bc9528e2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_43ca092bed68b1f261_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb38f00ce463098c3f_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_794e3e792c6bcda81e_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e1ab03d1f8ecf052f_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_1eddb17ab3760c6a88_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d078586b8948131cb7_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_c27049f73194a7fc83_ck` — check: request_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f031d219f4a7284f9_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_068ed8456eb1ba9e2d_ck` — check: requester_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_266ca33a9ba21b0784_ck` — check: proposed_payee_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da65e6c0d5e6964e76_ck` — check: requested_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_53fc2d59c03f334080_ck` — check: supporting_evidence_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e5877e1627f149a85_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_95f98541af55d65b8a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_57d52fe29f0592df0c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_29cd40e8f67c6e53dc_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e37451c1e0df907455_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_105799f415c10d4aeb_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_81cc00921904542321_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c3f28dd106843bdd85_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3227da8e1b7d40d52e_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0a1b4e90f017f0da87_fk` | `data_space_id`, `requester_person_id` | [identity.persons](01-foundation.md#identity-persons) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3d65a85dc5172bc2ce_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_901b8d739088dc8ad2_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_470c1ab90a582a4cad_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c0cb07a2a23861c235_fk` | `request_state_code_version_id`, `request_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_59fcd7152e5df3e52c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_40b7d5bd84451e3558_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_79990f6bc1fbcb3578_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_638791ef93b63713b7_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3df940769bfe9cb331_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e18f15f4044685cb55_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_73930856dd38e9a090_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_648af1603a59c9ce4b_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_f712523df024c605cb_ix` | `data_space_id`, `requester_person_id`, `id` | false | requester_person_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: requester_person_id |
| `p_c3925a5d2d083fb532_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-refund_decisions"></a>

## `finance.refund_decisions`

Physical mapping of refund_decision; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FRD`. **Typed context owner:** yes.

**Canonical input:** [collections-and-refunds.md](../../../../domains/clinical-care/dictionary/collections-and-refunds.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `refund_request_id` | `uuid` | O | `finance.refund_requests`; Original request when known. No additional requiredness condition; preserve actual source meaning. |
| `decision_state_code` | `text` | R | Pending/approved/declined/unknown source context. No additional requiredness condition; preserve actual source meaning. |
| `decision_reason` | `text` | R | Actual financial basis and scope. No additional requiredness condition; preserve actual source meaning. |
| `reviewer_actor_id` | `uuid` | O | `iam.actors`; Known approving/reviewing actor, not implied by updated_by. No additional requiredness condition; preserve actual source meaning. |
| `source_reviewer_label` | `text` | O | Original decision-maker where not locally bound. No additional requiredness condition; preserve actual source meaning. |
| `payee_basis` | `text` | C | Checked recipient basis. Required for approved if source supports approval; not inferred from original payer or bank label. |
| `decision_evidence` | `text` | C | Support for asserted approved/declined decision. Required when asserting approved/declined; retain actual attribution or source limitation rather than inventing approval. |
| `decided_at` | `timestamptz(6)` | O | Actual decision time if known. No additional requiredness condition; preserve actual source meaning. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.refund_decisions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |
| `decision_state_code_version_id` | `uuid` | R | Pinned code family refund_decision_state; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_0eaf6608add87f0155_ck` — primary key: id
- `p_248e2b068c6e96941b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1532c015ef42196e3e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ea08dede32fe534608_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f2bb76c3db0078687c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_f8f8249b3a2cf41332_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5398377f9b7094c591_ck` — guard: CODE: decision_state_code belongs to refund_decision_state at decision_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ea164d114fb4ad9f59_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_b84dbc1b814d2c83e4_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_4acb016c79f1e07051_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_9df21dcc7f3206424e_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_d5a72de83bfe4c916d_ck` — check: reference_kind_key = 'finance.refund_decisions'
- `p_44962d8bcf4484f2cd_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b0ad2817fc540faba7_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_7b9d97e13219f288d9_ck` — guard: Code decision_state_code and decision_state_code_version_id either both null or same published family refund_decision_state; no caller-controlled family.
- `p_fb637228ab566e01ac_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_051220fa5f96cec59c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fd415a62a28a0b5c11_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9e03e53cd153eb220c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e733917786cc6e389e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f84f9c95708c5d53f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_da9fb73f47d4b68613_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fac74d82196c4c1f69_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_82c0556e17dd26294a_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_15fd3abafb98c1b3e8_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_83883b55c0015383e4_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_c6cad969e55379a8e3_ck` — check: decision_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eee44a0afc40a62c99_ck` — check: decision_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e3840095f2f853e8e6_ck` — check: source_reviewer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c0104035ba690663d6_ck` — check: payee_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef8bf286a8d21a6696_ck` — check: decision_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9b783496f5c1c3cd26_ck` — check: decided_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b68a2e22b99b9891a3_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3b60e043fdeec6bae5_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_848a93f7fad63f45a3_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_938d75208a5eb79669_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_120775034e86f7029e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e032638d540474086b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_14a21e0550c590425a_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4edbc9020c8b7b1b02_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c307d5482244def67a_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_60c8c8fa1a1e209441_fk` | `data_space_id`, `refund_request_id` | [finance.refund_requests](07-finance.md#finance-refund_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bafc6c72594233b2d4_fk` | `reviewer_actor_id` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4c2db1a014e259013f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b5119b5f118cf6e30b_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_de8d7fb12e197eda90_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0d956dce90e6461eb1_fk` | `decision_state_code_version_id`, `decision_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_e9256f98583dc71fe7_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4524a9d8b2c2ab1040_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_448a7eb6f3ef1ddebd_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6d2b7dfdd614e38f1a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2a32a0bae5e8a3475e_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_4aace4b6fc31e49ea4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_a9a9832379ef40d474_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_a4288cbf4f53829a49_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_928a178a3e650a652b_ix` | `data_space_id`, `refund_request_id`, `id` | false | refund_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: refund_request_id |
| `p_c251cbaa9173d88833_ix` | `data_space_id`, `reviewer_actor_id`, `id` | false | reviewer_actor_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: reviewer_actor_id |
| `p_a2e52ff29ba9efdde5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-refund_payouts"></a>

## `finance.refund_payouts`

Physical mapping of refund_payout; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FRP`. **Typed context owner:** yes.

**Canonical input:** [collections-and-refunds.md](../../../../domains/clinical-care/dictionary/collections-and-refunds.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `event_time_kind_code` | `text` | R | Precision/meaning of this recorded event time. Draft: instant, interval, date_only, reported, unknown. |
| `event_started_at` | `timestamptz(6)` | C | Exact event instant or interval start. Required for instant/interval; do not invent an instant from a date-only record. |
| `event_ended_at` | `timestamptz(6)` | O | Recorded interval end. If known, not before start; absent end can mean ongoing/unknown, not zero duration. |
| `event_local_date` | `date` | C | Source civil date when exact event time is unknown. Required for date_only; no invented midnight or time-zone conversion. |
| `event_time_zone` | `text` | O | Source/display time-zone context where known. UTC instant and original local date remain distinct; no India/US assumption. |
| `reported_event_text` | `text` | C | Original partial/date-range or uncertain timing statement. Required for reported; no fabricated DOB/event timestamp. |
| `event_time_unknown_reason` | `text` | C | Why event timing is not known. Required for unknown; audit timestamps do not fill this gap. |
| `amount_state_code` | `text` | R | Whether this particular monetary amount is stated. Draft: known, unknown, not_applicable; confirmed financial milestones require known. |
| `amount` | `numeric(24,6)` | C | Exact stated amount for the record purpose. Required when known; unknown is null, not zero. No floating-point money. |
| `currency_code` | `text` | C | Currency of the stated amount. Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed. |
| `refund_decision_id` | `uuid` | O | `finance.refund_decisions`; Known source authorisation; unknown external linkage not fabricated. No additional requiredness condition; preserve actual source meaning. |
| `payout_state_code` | `text` | R | Instructed/pending/confirmed/failed/reversed/unknown source context. No additional requiredness condition; preserve actual source meaning. |
| `payee_label` | `text` | R | Actual or intended recipient as source states. No additional requiredness condition; preserve actual source meaning. |
| `transaction_reference` | `text` | O | External payment reference, not proof of receipt. No additional requiredness condition; preserve actual source meaning. |
| `confirmation_evidence` | `text` | C | Actual realised payout evidence. Required when confirmed. |
| `source_authorisation_note` | `text` | C | Reason/basis when no local decision link exists. Required when refund_decision_id is absent; not authorisation to execute a future live payout. |
| `remaining_difference_note` | `text` | O | Pending/unmatched/failed amount or source uncertainty. No additional requiredness condition; preserve actual source meaning. |
| `payment_method_code` | `text` | R | Actual/intended outward payment method as source states. No additional requiredness condition; preserve actual source meaning. |
| `transaction_reference_issuer` | `text` | C | Source issuer of external payout reference. Required when transaction_reference supplied; unknown original scope stays unverified in provenance, not a guessed bank. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.refund_payouts; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_time_kind_code_version_id` | `uuid` | R | Pinned code family event_time_kind; code and version either both present or both null. |
| `amount_state_code_version_id` | `uuid` | R | Pinned code family amount_state; code and version either both present or both null. |
| `payout_state_code_version_id` | `uuid` | R | Pinned code family refund_payout_state; code and version either both present or both null. |
| `payment_method_code_version_id` | `uuid` | R | Pinned code family payment_method; code and version either both present or both null. |
| `authority_period_id` | `uuid` | C | `finance.authority_periods`; Required for locally posted effect; original outside claim may lack local posting authority. |
| `source_event_key` | `text` | C | Required for actual posting; scoped event identity, not content-only deduplication. |
| `journal_entry_id` | `uuid` | C | `finance.journal_entries`; Exact realised local posting when ledger is authoritative; absent for source-follow-up-only context. |
| `effect_version_id` | `uuid` | C | `finance.effect_versions`; Required for local instructed refund; immutable exact payee/amount/revision. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_3099c988b0ba920721_ck` — primary key: id
- `p_a6db4737de5fd1f5c5_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1e292fa5371a2537b3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8cb7d8b1f3c065cae6_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_e5c59195972e46f2ea_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_cb0ad85f70245602c4_ck` — guard: CODE: event_time_kind_code belongs to event_time_kind at event_time_kind_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e8cd7cd447aeeb6c2e_ck` — guard: CODE: amount_state_code belongs to amount_state at amount_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_86f0b3674235936b59_ck` — guard: CODE: payout_state_code belongs to refund_payout_state at payout_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_35b444c14e9c6218f8_ck` — guard: CODE: payment_method_code belongs to payment_method at payment_method_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8268b809aad15ff524_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_915a7442a67227ab6d_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_51d0d78d4f2fd003f0_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_42ff1e3dedd9a7a88c_ck` — guard: INHERITED EventTime: event_time_kind_code: Draft: instant, interval, date_only, reported, unknown.; event_started_at: Required for instant/interval; do not invent an instant from a date-only record.; event_ended_at: If known, not before start; absent end can mean ongoing/unknown, not zero duration.; event_local_date: Required for date_only; no invented midnight or time-zone conversion.; event_time_zone: UTC instant and original local date remain distinct; no India/US assumption.; reported_event_text: Required for reported; no fabricated DOB/event timestamp.; event_time_unknown_reason: Required for unknown; audit timestamps do not fill this gap.
- `p_2e40663fa7010e1d02_ck` — guard: INHERITED Amount: amount_state_code: Draft: known, unknown, not_applicable; confirmed financial milestones require known.; amount: Required when known; unknown is null, not zero. No floating-point money.; currency_code: Required with amount; compare/apply within the same currency unless separately evidenced conversion is designed.
- `p_a2372253a46ac33377_ck` — check: reference_kind_key = 'finance.refund_payouts'
- `p_21d1a6a975474efe0a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2d47dc91d07272b271_ck` — guard: Code event_time_kind_code and event_time_kind_code_version_id either both null or same published family event_time_kind; no caller-controlled family.
- `p_492362c97c3904fcf0_ck` — guard: Code amount_state_code and amount_state_code_version_id either both null or same published family amount_state; no caller-controlled family.
- `p_7868d14e2930ab7392_ck` — guard: Code payout_state_code and payout_state_code_version_id either both null or same published family refund_payout_state; no caller-controlled family.
- `p_43da7de108b82f70ce_ck` — guard: Code payment_method_code and payment_method_code_version_id either both null or same published family payment_method; no caller-controlled family.
- `p_6531455a4b64c4eca0_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d6c3b2fd251520d344_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fe05993202ca000cf7_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b0e00b6a0bac3c884_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_381ed3bed1c8dbc118_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_193a9b7b66bd892637_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_033c04fa5b39ff44d0_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_690e408c59205f4870_ck` — check: event_time_kind_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1d10a7eea266511c5c_ck` — check: event_started_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_36f1330f7e35cec5cc_ck` — check: event_ended_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_04473b43a2a51b9e92_ck` — check: event_local_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_af96bf0c10d8ceae79_ck` — check: event_time_zone is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d5d998e88c317a2445_ck` — check: reported_event_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8f9b44473f214f6fb5_ck` — check: event_time_unknown_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_14f92624578264b242_ck` — check: amount_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7e32bd23b540352df3_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_cfbe4bbfd1b7d3b0b8_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_259a118a4c02e4a940_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_5df2e28e64afd32ad0_ck` — check: payout_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_301c2f8d282d75e220_ck` — check: payee_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_aed0b37f5ba9964f32_ck` — check: transaction_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b43f5f247a3842e094_ck` — check: confirmation_evidence is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_83522e1bc80a3796e1_ck` — check: source_authorisation_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2967455685a5760028_ck` — check: remaining_difference_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5451ca72cf79e067a2_ck` — check: payment_method_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_726ab665b77d50ebbe_ck` — check: transaction_reference_issuer is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_421d0b9ba6c7145ca0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a92490a5e7371f55c9_ck` — check: source_event_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e182adc8fe29697577_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b161f7596dd7cb2233_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4bb0c515ef49b057aa_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_216e012585150483e8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4499903920bb5e1430_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5d435ca15020c9e501_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_277e2c9653d89c4c4b_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_94e44d08bf858de2c4_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_db10f24dd1b90791ac_fk` | `data_space_id`, `refund_decision_id` | [finance.refund_decisions](07-finance.md#finance-refund_decisions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_549ce8536a0e7d38ab_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b1d0dda2e54b08888e_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5760fb59d2a00a7c29_fk` | `data_space_id`, `journal_entry_id` | [finance.journal_entries](07-finance.md#finance-journal_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b4d839c27426f16fff_fk` | `data_space_id`, `effect_version_id` | [finance.effect_versions](07-finance.md#finance-effect_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ce3f9aface9bcd9b0d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_a2deb96c10843b4b66_fk` | `event_time_kind_code_version_id`, `event_time_kind_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0971d0a4cec7e1fac1_fk` | `amount_state_code_version_id`, `amount_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_f3a7fd112a83680e1d_fk` | `payout_state_code_version_id`, `payout_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_fb5c14ff9964ffd0ac_fk` | `payment_method_code_version_id`, `payment_method_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a25e88d98b3003e676_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2dcb68000e3b7b18f8_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_452aecd6dfec1a38ac_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_fd352c5db14a2e9798_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_35567cd9c3e13bc286_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_969939f2990a37bd0e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e1be90f306a517df26_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_cfabd1460c359b1722_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_94ba5d4a6d0d2a1715_ix` | `data_space_id`, `refund_decision_id`, `id` | false | refund_decision_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: refund_decision_id |
| `p_ea41888cb43e107512_ix` | `data_space_id`, `authority_period_id`, `id` | false | authority_period_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_d97a7cb30a1984872b_ix` | `data_space_id`, `journal_entry_id`, `id` | false | journal_entry_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: journal_entry_id |
| `p_fc33b6957bd76b35a4_ix` | `data_space_id`, `effect_version_id`, `id` | false | effect_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: effect_version_id |
| `p_ae0995ff5da4cd1ed7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-refund_request_collection_links"></a>

## `finance.refund_request_collection_links`

Physical mapping of refund_request_collection_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FRRCL`. **Typed context owner:** yes.

**Canonical input:** [collections-and-refunds.md](../../../../domains/clinical-care/dictionary/collections-and-refunds.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `refund_request_id` | `uuid` | R | `finance.refund_requests`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `collection_id` | `uuid` | R | `finance.collections`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `requested_return_amount` | `numeric(24,6)` | O | Original amount requested from this source if specified. No additional requiredness condition; preserve actual source meaning. |
| `currency_code` | `text` | C | Currency of requested_return_amount. Required when amount supplied. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.refund_request_collection_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_f6f8195e53a311992f_ck` — primary key: id
- `p_94979a0706a482a02e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1bd4b2ef3157d7c890_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_45aa032c94ceceec06_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_9318021f92a221b978_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3bb29d3390f87360de_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_3a02206c329bff8f10_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_5c43c51b30fc8d065f_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_0e6984135fabadb03c_ck` — check: reference_kind_key = 'finance.refund_request_collection_links'
- `p_e0fd7349798357e22a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_41b79f92ac61a408f7_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2816b3476987b6c492_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9245f9d69aa88fcf0b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_32f07b381abd4fe5dd_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f9cd27d3ae55371a0c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_caa43a2a29851b7eed_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fdf0a00e45a1d30d12_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c8c94383dcc31c5d73_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fbfaef8c618748f41e_ck` — check: requested_return_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_f40fab8f635f56c69e_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2a2479964231b18a99_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_5fe8adfa5fbbe8f5dc_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f5d5f8255635b47d2f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_65d1830f51dd0b4639_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0832d3b68465329ca1_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b4f4adb6e43cc1b18e_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0a8e4313bfc4569d2b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_af79b5657dd9decfb7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b8a4c6371830f8d5e7_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a45b01314c84403f18_fk` | `data_space_id`, `refund_request_id` | [finance.refund_requests](07-finance.md#finance-refund_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_219b5b270199157190_fk` | `data_space_id`, `collection_id` | [finance.collections](07-finance.md#finance-collections) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5a18e10d5787d109eb_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_68128ca41157af1cbb_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0af7d2331c2e63817a_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_45c5ca050d161a6a65_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f7a6aedc98e1c11981_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_da203735881c69d01f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2d98e4e242278072f9_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ce8a3624ba966c2e57_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_70c0ffc8d8e7cf3978_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8ce5de5175a1853776_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_3093c277984fd0689b_ix` | `data_space_id`, `refund_request_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: refund_request_id |
| `p_3b6d13b7eb5ec16536_ix` | `data_space_id`, `collection_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: collection_id |
| `p_b7463778a5ced55abd_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-refund_payout_collection_links"></a>

## `finance.refund_payout_collection_links`

Physical mapping of refund_payout_collection_link; canonical business meaning remains in docs/domains/clinical-care/dictionary/collections-and-refunds.md

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FRPCL`. **Typed context owner:** yes.

**Canonical input:** [collections-and-refunds.md](../../../../domains/clinical-care/dictionary/collections-and-refunds.md). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | How this information entered the system. Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Specific existing supporting source version. May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed. |
| `source_issuer_label` | `text` | C | Original issuer as supplied when no known party is associated. Required with source_record_ref if source_issuer_party_id is absent. |
| `source_record_ref` | `text` | O | Original record/document reference, not this row public_id. No additional requiredness condition; preserve actual source meaning. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_issuer_party_id` | `uuid` | O | `organisation.parties`; Known original issuing party. No additional requiredness condition; preserve actual source meaning. |
| `source_author_label` | `text` | O | Source-described author when no person association is known. Preserve exact attribution/uncertainty; not created_by. |
| `refund_payout_id` | `uuid` | R | `finance.refund_payouts`; One endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `collection_id` | `uuid` | R | `finance.collections`; The other endpoint of this purpose-specific association. No additional requiredness condition; preserve actual source meaning. |
| `association_basis` | `text` | R | Source/evidence explaining the specific relation, not a guessed match. No additional requiredness condition; preserve actual source meaning. |
| `mapping_state_code` | `text` | R | Proposed/confirmed/uncertain allocation meaning. No additional requiredness condition; preserve actual source meaning. |
| `returned_amount` | `numeric(24,6)` | C | Amount attributed to this original collection. Required and positive when confirmed. |
| `currency_code` | `text` | C | Currency of returned_amount. Required with returned_amount; compatible with original collection and payout. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.refund_payout_collection_links; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `mapping_state_code_version_id` | `uuid` | R | Pinned code family financial_mapping_state; code and version either both present or both null. |

### Constraints and transactional guards

- `p_b99c31ad81840afede_ck` — primary key: id
- `p_a1fb655fb3692bf838_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7323c32ffbe35c6a10_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_4b123d7aa07c977252_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4f694488c45ff7d2cf_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_9ad6021082beeb41a1_ck` — guard: CODE: mapping_state_code belongs to financial_mapping_state at mapping_state_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_933ef63b39a38032f0_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_b2aed4f183c26cd0c7_ck` — guard: Exact canonical record conditions retained in the structured specification; read the canonical owner above alongside the field conditions. No source observation is promoted into a universal legal/clinical policy.
- `p_125e806fcabc4df16b_ck` — guard: INHERITED Provenance: record_origin_code: Draft: local_entry, source_document, external_record, patient_report, related_person_report, device_report.; source_issuer_party_id: No additional requiredness condition; preserve actual source meaning.; source_issuer_label: Required with source_record_ref if source_issuer_party_id is absent.; source_record_ref: No additional requiredness condition; preserve actual source meaning.; source_evidence_version_id: May be unknown; do not create a fake document. Evidence revision cycles/self-source are not allowed.; source_author_label: Preserve exact attribution/uncertainty; not created_by.
- `p_a5aa3a992e11270a25_ck` — check: reference_kind_key = 'finance.refund_payout_collection_links'
- `p_7c3c9652f7521abbc4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5e6310fcc1ca0955ab_ck` — guard: Code mapping_state_code and mapping_state_code_version_id either both null or same published family financial_mapping_state; no caller-controlled family.
- `p_4ee19b56eae62d8978_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_13787eaf7c399ea929_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_44931ef58cd4227d6d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b194a76ab2f9a936fb_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_092db292e49209c2ea_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8feb495adc7678d8fd_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e3d7652e82b9b739ea_ck` — check: source_author_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c56476ece62659d527_ck` — check: association_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_02125c39efff95a0cc_ck` — check: mapping_state_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5a3d708e57f7ec5948_ck` — check: returned_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_24d9c9c47013026230_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c7154205553bad21ca_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_571258dc6643594358_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_653015540479b3e21c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_903b700556c6123c78_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ae31d2806e116955dc_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_382b82eefca7815dd5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9fbe55997a2e79b61c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_106775797c0a202376_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_115e40dda5f67e40c1_fk` | `data_space_id`, `source_issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9855d8806e1d96335c_fk` | `data_space_id`, `refund_payout_id` | [finance.refund_payouts](07-finance.md#finance-refund_payouts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_136e2abb6ab21954a1_fk` | `data_space_id`, `collection_id` | [finance.collections](07-finance.md#finance-collections) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e38e4b6d01eb806a5d_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a1b793d0e31c0bacac_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_1c89347d4eef2801de_fk` | `mapping_state_code_version_id`, `mapping_state_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_c04c6346b617327e08_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1aa161eaf0de7fa1e3_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_302b23b0eb7fdf5b14_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_1ca1f3d862bbcd3808_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_f6c8261592c9d1f1d7_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_c79c382fff72e8906d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ceda866f18be2f82fb_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_67d3ccb31bb53f7bf6_ix` | `data_space_id`, `source_issuer_party_id`, `id` | false | source_issuer_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_issuer_party_id |
| `p_f4bc35ddc5a9bcec6c_ix` | `data_space_id`, `refund_payout_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: refund_payout_id |
| `p_af149eaf1d6df8e81a_ix` | `data_space_id`, `collection_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: collection_id |
| `p_9450b9cb408374cbda_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-tariff_versions"></a>

## `finance.tariff_versions`

One effective source/customer/route-specific tariff release

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FTV`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `tariff_name` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `agreement_version_id` | `uuid` | O | `commercial.agreement_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.tariff_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_ab8c55612bf22e8f4e_ck` — primary key: id
- `p_c90d8cf4499838e74a_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a18145970b78f3bf83_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3df53ea95c850320b7_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_75d1afcaa0d5a54b7f_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_e27386c0e213ec2d2f_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_1f8d05b170c3b939c9_ck` — check: reference_kind_key = 'finance.tariff_versions'
- `p_b7474d845ea46d1781_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2d33971a8b1c5ce333_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_548521985c1b9ce464_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_14d0741f36934a224c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0087c4abf9f83e4660_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_90c51aee42edb84ce3_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e623424246707ec210_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_281bbe9cf19cc5ac15_ck` — check: tariff_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_79e76fc43ccf5d361c_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dcb7294d190f189ce0_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6efc01fc680a2408be_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_28065f48ffde65f9b2_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_1b9c5eaee4a0a7f51e_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_496c0fb94a24f63185_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0029cc92e7be117290_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a67a5fca6c89261c80_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_1c5f5b345e695bbee2_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f6743f3ca421163f10_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c59e3b667a8b4c6f10_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ece6fc71b641b2a5f9_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d66f70fb3d75476622_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_78c7c2c0485ead3307_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_620e206236c62e9d3a_fk` | `data_space_id`, `agreement_version_id` | [commercial.agreement_versions](01-foundation.md#commercial-agreement_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_92452aefca4d656341_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4ce53992eb3a16225e_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_2e1ce3f183c5139ab1_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_724e3f70e78e3a1a51_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5aea0baafbb831f9ad_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_fd5dd14442ec60ab3c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c64b8cf1ccb94a9cf4_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_823b6597fbcd7b19f3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_97ec4b7d5cf8e35f8c_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_5d4875add7309cad6b_ix` | `data_space_id`, `agreement_version_id`, `id` | false | agreement_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: agreement_version_id |
| `p_58292a3b6c17e50bfd_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-tariff_items"></a>

## `finance.tariff_items`

One service/product price basis in a release

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FTI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_item_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_price` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `price_unit` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `inclusions_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `tariff_version_id` | `uuid` | R | `finance.tariff_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `service_id` | `uuid` | O | `organisation.service_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `product_id` | `uuid` | O | `catalogue.product_definitions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.tariff_items; immutable. |
| `source_item_code_version_id` | `uuid` | C | Pinned code family finance_tariff_items_source_item_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_9974a1a988d0b93cc8_ck` — primary key: id
- `p_c616aaace929c063a4_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1e13ae415724c84096_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_ed8b8e2239eef45f24_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5c3c37fc6cfa0553ef_ck` — guard: CODE: source_item_code belongs to finance_tariff_items_source_item_code at source_item_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_eab5d3d957a3f1ddbf_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_00b7fa0b184a15925d_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_6f7e8af5c2498f6ae7_ck` — check: reference_kind_key = 'finance.tariff_items'
- `p_09b1bc0dc62e3620e5_ck` — guard: Code source_item_code and source_item_code_version_id either both null or same published family finance_tariff_items_source_item_code; no caller-controlled family.
- `p_a27f638bb8e3a84799_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_64f16e4ec28baee75e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3c53b6e8f1645f94ae_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8220998820fd64f3be_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5eac3fc0b559bd4149_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f82302939ce09361cb_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5999a3a1250fa88e79_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_70af634f0d8e650649_ck` — check: source_item_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_265b6930682184c2da_ck` — check: unit_price is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_71ddeb6d5b24e96729_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ab51ba50f93d0969eb_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_61b3d3b22e8aab7f16_ck` — check: price_unit is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cbf71babc0ae72e9be_ck` — check: inclusions_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1ac9cef30ee2997973_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_5dbe19d68f8aa0eef0_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_863be6954a2472e943_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d1f75fcd5662e2149e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7ea5aaf0997614d2a7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_41b9b53688d0d68451_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_da14e53fe9cb8f6844_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2f431ca07bfb1c365e_fk` | `data_space_id`, `tariff_version_id` | [finance.tariff_versions](07-finance.md#finance-tariff_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c8e0d72a8d1e80ab91_fk` | `data_space_id`, `service_id` | [organisation.service_definitions](01-foundation.md#organisation-service_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2f9f2042ec57823274_fk` | `data_space_id`, `product_id` | [catalogue.product_definitions](05-diagnostics.md#catalogue-product_definitions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7bbd94a5330042206f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5aa88536f5c80ade21_fk` | `source_item_code_version_id`, `source_item_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_33c2c0f7380e046cab_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_aaf0da452ff7cfccb6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_4ab9d4246a4096fa32_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_118a90e4ade9ad6175_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_7ee67d68e02840fc9b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_24e57aec2a4e540405_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8ade7434fba653ab30_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_b9b1e58cd0ea5f5b78_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_1133490fa66bf92e91_ix` | `data_space_id`, `tariff_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: tariff_version_id |
| `p_b1786be909c2c37de1_ix` | `data_space_id`, `service_id`, `id` | false | service_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: service_id |
| `p_e50f4d67043e5c4b04_ix` | `data_space_id`, `product_id`, `id` | false | product_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: product_id |
| `p_3e43eb94f22be2f126_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-package_versions"></a>

## `finance.package_versions`

One sourced package/bundle revision and scope

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FPV1`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `package_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `package_name` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `route_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_terms` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `tariff_version_id` | `uuid` | O | `finance.tariff_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.package_versions; immutable. |
| `package_code_version_id` | `uuid` | R | Pinned code family finance_package_versions_package_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_713d6e6b5bd8841a79_ck` — primary key: id
- `p_380712f97599413377_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_647ceb2e45d0a6e3fa_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_effbfd05634501dfba_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_56a72cc730945fe951_ck` — guard: CODE: package_code belongs to finance_package_versions_package_code at package_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_66e9cd8567ae1ab929_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_94f5d19e2bf7306ec4_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_91ca1c1fdc1fa30c91_ck` — check: reference_kind_key = 'finance.package_versions'
- `p_21a27a7dd8a35b3883_ck` — guard: Code package_code and package_code_version_id either both null or same published family finance_package_versions_package_code; no caller-controlled family.
- `p_53180c9f4d25e972bb_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a8a837a48bc4d16def_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_70bf1ceeb57323467e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_b34dbfe46616fde225_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f922ce65189a724c8a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fa1a2cb95c43ce11d6_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d81e9783c5c24ba3a8_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_65b8c267739b19567a_ck` — check: package_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_830841110665e87f53_ck` — check: package_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a89c17c684371d51e5_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_59ccebd835044c4533_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_61f11877b08482f2c9_ck` — check: route_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61fa7dcc241b567cf6_ck` — check: source_terms is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_71d742230a860c5a47_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7c1f6d1b5c0a1c5bc6_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_02b72a396ccbe69054_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b5e17b6af4d413aa94_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_44004461b707eec68f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_329179ea5dcdc1b310_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_708280e8f7f2116c79_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3ffd793e2989737bca_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0dcbd5b1d1066ef182_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_18e5d27f2a3607d1bb_fk` | `data_space_id`, `tariff_version_id` | [finance.tariff_versions](07-finance.md#finance-tariff_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3e1332b01e8f30ccef_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d22cc9df62dda196ce_fk` | `package_code_version_id`, `package_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_7d3344bd1eb1f40d8f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9d9de05240c8d80ea8_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2eae22553ef2748619_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_8f829249ad4a2b6c0a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ee3f09d77ae8036057_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_43511662ab1581edae_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3de23595483f394e55_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_05c56a1b3d147a238f_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0b4b1cecf4d47de4c2_ix` | `data_space_id`, `tariff_version_id`, `id` | false | tariff_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: tariff_version_id |
| `p_6dba2b6d47b4495bae_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-package_items"></a>

## `finance.package_items`

One inclusion/exclusion/quantity basis in a package

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FPI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `inclusion_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `quantity_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `item_limit_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `package_version_id` | `uuid` | R | `finance.package_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `tariff_item_id` | `uuid` | O | `finance.tariff_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.package_items; immutable. |
| `inclusion_kind_version_id` | `uuid` | R | Pinned code family finance_package_items_inclusion_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_9661ed654b29552409_ck` — primary key: id
- `p_951e4fcf6da8893ce8_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_5420c86bc951feca17_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8a20afbc021b02f1de_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b37cc1c833a350ccb8_ck` — guard: CODE: inclusion_kind belongs to finance_package_items_inclusion_kind at inclusion_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_96d5f8dba892a3e916_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8a1e7e7c30ce4e7ed8_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_99820785994f56cf04_ck` — check: reference_kind_key = 'finance.package_items'
- `p_43cc06c3b419173a2b_ck` — guard: Code inclusion_kind and inclusion_kind_version_id either both null or same published family finance_package_items_inclusion_kind; no caller-controlled family.
- `p_17e00cef3496af97ec_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_5e24dba906a0fa12a1_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c7a2baa10bb199ec90_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_329b0016b7647b2a10_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dff9b3b1f6e91f9a78_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_176b36b2063b2db977_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_df9cad4b1ea5f4a182_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_db9eae0a86866bcff4_ck` — check: inclusion_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_589e3281eabc83e59b_ck` — check: quantity_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_81cc0dc8f02163111a_ck` — check: unit_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_713858e10f2c552f03_ck` — check: item_limit_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_10258541cc43468ffd_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_cd83065efe769b5230_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3a9cd6169fbe5e2a57_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2506e21adcdd7b3f7d_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9174325d7b39544288_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3a686c634682117153_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5d44c2187505586250_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4d3d6eadcd39e1dd28_fk` | `data_space_id`, `package_version_id` | [finance.package_versions](07-finance.md#finance-package_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2c4f14f54584e0d6c9_fk` | `data_space_id`, `tariff_item_id` | [finance.tariff_items](07-finance.md#finance-tariff_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_512d09b8bff1adf494_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c5acf5575a112b46de_fk` | `inclusion_kind_version_id`, `inclusion_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_ad2250d69e65cba50a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_9f97a6dbf5aa690bd0_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_318353dc4df8265d8e_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_0d4a7b7a987eab5e92_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_22bd522d72979ea963_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_a395986b9a0f7098fb_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_ff1180258b90561c2d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_d403bb043cac811432_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_8b7e8371a6a2a484b0_ix` | `data_space_id`, `package_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: package_version_id |
| `p_2983706e3f44917f7d_ix` | `data_space_id`, `tariff_item_id`, `id` | false | tariff_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: tariff_item_id |
| `p_cad2ab7fba1138723f_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-bill_adjustments"></a>

## `finance.bill_adjustments`

One approved correction/credit/debit basis linked to an original billed item

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FBA`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `adjustment_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `proposed_amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `bill_item_id` | `uuid` | R | `finance.bill_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `authority_request_id` | `uuid` | O | `iam.authority_requests`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.bill_adjustments; immutable. |
| `adjustment_kind_version_id` | `uuid` | R | Pinned code family finance_bill_adjustments_adjustment_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `authority_period_id` | `uuid` | C | `finance.authority_periods`; Required for locally posted effect; original outside claim may lack local posting authority. |
| `source_event_key` | `text` | C | Required for actual posting; scoped event identity, not content-only deduplication. |
| `journal_entry_id` | `uuid` | C | `finance.journal_entries`; Exact realised local posting when ledger is authoritative; absent for source-follow-up-only context. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_8879de0ec428597054_ck` — primary key: id
- `p_0fd0e4ba7ece578e9f_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1e23d35f762349b8b4_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9c0cd33a90f5fadb8c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_14877c2f057437a4eb_ck` — guard: CODE: adjustment_kind belongs to finance_bill_adjustments_adjustment_kind at adjustment_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_231f51b4eab78306c9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_ffbac987c7902ef5d4_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_eeb5c24d79bc0d1e25_ck` — check: reference_kind_key = 'finance.bill_adjustments'
- `p_54ccb0dfa31b9bed3c_ck` — guard: Code adjustment_kind and adjustment_kind_version_id either both null or same published family finance_bill_adjustments_adjustment_kind; no caller-controlled family.
- `p_7b79b7463aa8c0de83_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_23fb6924716eff0e85_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a1d90fb91cb7656155_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e0bb83beea50f7af5c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4253198c584a1cb082_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_844dfc428e7aa3832c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_737675cab4cbff7139_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d10e147c6122208058_ck` — check: adjustment_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_220aa7a65579b32b94_ck` — check: proposed_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_cff23a9005615e0b07_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a163edc31678edbcad_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_99b327b38f283f18c7_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_80ba5bd36e79476b64_ck` — check: effective_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6b9eaa1d9d6a4a985e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_86502738bc7e42d99f_ck` — check: source_event_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ae37cd461ef9b0d56a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c5eeeb84a351d58a60_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_132f674e6195948f5f_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2ef24849bde9fdaf5b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_01500bd5fcdfc65086_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ccb155ca950cc40e4c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2e4e587b2185b8525e_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_913f2969cf129db5a2_fk` | `data_space_id`, `bill_item_id` | [finance.bill_items](07-finance.md#finance-bill_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b3444c8443d9bd1046_fk` | `data_space_id`, `authority_request_id` | [iam.authority_requests](01-foundation.md#iam-authority_requests) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ed3e8807e79603541e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a8a96a0c54467ef4b6_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_97577b70f046340df4_fk` | `data_space_id`, `journal_entry_id` | [finance.journal_entries](07-finance.md#finance-journal_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4fc061cfc5d4bb724e_fk` | `adjustment_kind_version_id`, `adjustment_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_de15ed3103c42fbf2f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ef07aa333bd6072ba7_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0c17c405ef262a9470_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9b1ec276433c53abfe_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8fb2236f91e6e0c1ac_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3bb4432ab8618b506f_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_10e0d7bdc7de1e2119_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_598c22103e52ca4898_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2b9c3846e6a1ccb24b_ix` | `data_space_id`, `bill_item_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: bill_item_id |
| `p_5f80e39c5c685492a7_ix` | `data_space_id`, `authority_request_id`, `id` | false | authority_request_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_request_id |
| `p_881b805702db860a87_ix` | `data_space_id`, `authority_period_id`, `id` | false | authority_period_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_c0adb033e9f268650e_ix` | `data_space_id`, `journal_entry_id`, `id` | false | journal_entry_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: journal_entry_id |
| `p_035e86cc6629f1b08a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-financial_document_numbers"></a>

## `finance.financial_document_numbers`

One jurisdiction/purpose-scoped issued document number and period

**Ownership:** business. **Coverage:** C27. **Specification wave:** W5. **Registered public-ID kind:** `FFDN`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `document_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issuer_number` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `sequence_period` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issued_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `revision_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `bill_id` | `uuid` | O | `finance.bills`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `issuer_party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.financial_document_numbers; immutable. |
| `document_kind_version_id` | `uuid` | R | Pinned code family finance_financial_document_numbers_document_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_5eb87ddadfeef070b2_ck` — primary key: id
- `p_77c5843c0599b6177c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_a3a0b6c547858399de_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_5a7360574d43fe94e1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_20b1d2a5f4b8b5af6e_ck` — guard: CODE: document_kind belongs to finance_financial_document_numbers_document_kind at document_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5dcb0665af7993354a_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_2b867eddb194ac1e7f_ck` — guard: Tariff/package price versions have effective source scope; no overlap for one exact active rate key without priority contract. Estimate is not bill. Each billed charge/work portion has exact source/item/version and no duplicate released charge effect. Unit price has independent currency/unit even when total unknown.
- `p_4e5937cc145af8b343_ck` — check: reference_kind_key = 'finance.financial_document_numbers'
- `p_9b2597289b4d055082_ck` — guard: Code document_kind and document_kind_version_id either both null or same published family finance_financial_document_numbers_document_kind; no caller-controlled family.
- `p_5386d2287c201eee47_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_a62b33cf6fd23dbf34_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ad571f0f1988972f21_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7deb21388a14b88e89_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ee279d4541a0944652_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7564221b2f772d4912_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_03b5051bf22f96fb02_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_02f4bbea00634146c9_ck` — check: document_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7b1c566bc87be098a6_ck` — check: issuer_number is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bd0dbb2a09d94fb81b_ck` — check: sequence_period is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d88168ec653a83b5d_ck` — check: issued_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e9f1d8a2be0cc73aff_ck` — check: revision_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_badac40d99e015ed29_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_44e97932a1e4534256_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_86fa78710f49de7219_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bac1492cc88888d192_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e181731e4c0750deca_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ee85005d03b8c439a1_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6c1f47de51764048ba_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a9ba6afbf6960d345c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d7dc30965937509a35_fk` | `data_space_id`, `bill_id` | [finance.bills](07-finance.md#finance-bills) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0615c3379338e2a5ab_fk` | `data_space_id`, `issuer_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f7b25dc30ef0613afb_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dadfc761905ec7e7bc_fk` | `document_kind_version_id`, `document_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_54a2ef36253ffa89cd_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_25cb3dcac438348cea_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8621fde624c53d5860_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4fc7e77597cfdddb48_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3a5e6cd8a3f3f68710_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_45425677043871ddd4_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_edbdc664bcfd6c15c6_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_94aa5ab2a38527d7ed_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_24708418775eb2f846_ix` | `data_space_id`, `bill_id`, `id` | false | bill_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: bill_id |
| `p_0880deab77cb1a395c_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_bc1c7588c36368565f_ix` | `data_space_id`, `issuer_party_id`, `document_kind`, `sequence_period`, `issuer_number` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-authority_periods"></a>

## `finance.authority_periods`

One explicitly agreed authority/source-of-truth period for a financial event scope

**Ownership:** business. **Coverage:** C28. **Specification wave:** W1. **Registered public-ID kind:** `FAP`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `financial_scope` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authority_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `cutover_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `agreement_service_id` | `uuid` | R | `commercial.agreement_services`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `authority_scope_reference_id` | `uuid` | R | `platform.record_references`; Canonical financial target scope; immutable scope tuple. |
| `event_family_code` | `text` | R | Pinned financial event family. |
| `currency_code` | `text` | R | Exact posting authority currency, not inferred from client location. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.authority_periods; immutable. |
| `authority_kind_version_id` | `uuid` | R | Pinned code family finance_authority_periods_authority_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `event_family_code_version_id` | `uuid` | R | Pinned code family finance_authority_periods_event_family_code; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a92c7f23070a69c18f_ck` — primary key: id
- `p_445cbc42dbd59cc56b_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b05528ed929c0603de_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3b20e166060dbb3595_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_877710991fd2cefc06_ck` — guard: CODE: authority_kind belongs to finance_authority_periods_authority_kind at authority_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7b15f5440e7d3032ee_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d764b5831a994e7c1f_ck` — guard: CODE: event_family_code belongs to finance_authority_periods_event_family_code at event_family_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_de74b6d47e11308b35_ck` — guard: Canonical financial authority tuple has no overlapping active effective periods. Activation requires evidenced opening/source balance and approved cutover; external-authority balance does not create a parallel local posting. Responsibility portions do not exceed evidenced applicable bill/item amount; no automatic payer-to-patient transfer.
- `p_69c930b78934c2e3dc_ck` — check: reference_kind_key = 'finance.authority_periods'
- `p_559ae86d8f5e277b44_ck` — guard: Code authority_kind and authority_kind_version_id either both null or same published family finance_authority_periods_authority_kind; no caller-controlled family.
- `p_0e8ad313b778e2b196_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_072533023fb3514168_ck` — guard: Code event_family_code and event_family_code_version_id either both null or same published family finance_authority_periods_event_family_code; no caller-controlled family.
- `p_8248f7c46c03c0bc1e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_43bcd146e450faebda_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a3cee58e24c9ada029_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1499431b2f0b8a0e0f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c92beeddf89261b16_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f41bafe16efa6458f_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_87f1e89804cf1464ab_ck` — check: financial_scope is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c88cf07e0ce95cd7e7_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7346385e75571e8b37_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8b49206f717bfd5048_ck` — check: authority_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_67b2bcf71bbaed8a41_ck` — check: cutover_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a85531c6038e74618d_ck` — check: event_family_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f7529bc6832411fccb_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_981336f776d8810b08_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_cb15301684b8afa29d_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4fa97211e806116c54_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec2e9bfcdd348d9935_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ace505d9fcb2144d2b_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e65bf47bed7b3ea2a6_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2028c90534666ee207_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e2c9c5516ae308e087_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fbf51efafb94b72b3e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a4684f78f7c93a0c1f_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3888b3305e38b08eac_fk` | `data_space_id`, `agreement_service_id` | [commercial.agreement_services](01-foundation.md#commercial-agreement_services) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7f3d277ae2e2446a4a_fk` | `authority_scope_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eb14b65f70d77cde2e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_089b336dceb59a95a0_fk` | `authority_kind_version_id`, `authority_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_2d27d5461b9223a7ef_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_1de625d87309d26a55_fk` | `event_family_code_version_id`, `event_family_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ec8be7d707d39eecf3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_acf36cd7a7715001d7_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_439e3fa9641464f47c_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6d93ee43e01a390dc3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_3781429ad3c09af145_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_1ed31a78fffd76686e_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_193f37a2e6ea85dc76_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_28e52f2269b0ec40f1_ix` | `data_space_id`, `agreement_service_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: agreement_service_id |
| `p_6515099b1595312185_ix` | `data_space_id`, `authority_scope_reference_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: authority_scope_reference_id |
| `p_6c61ba062b9fcacd05_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-responsibility_portions"></a>

## `finance.responsibility_portions`

One evidence-backed party responsibility portion for exact bill/item scope

**Ownership:** business. **Coverage:** C28. **Specification wave:** W1. **Registered public-ID kind:** `FRP1`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `responsibility_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_basis` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `bill_id` | `uuid` | R | `finance.bills`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `bill_item_id` | `uuid` | O | `finance.bill_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `responsible_party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `coverage_id` | `uuid` | O | `funding.coverages`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.responsibility_portions; immutable. |
| `responsibility_kind_version_id` | `uuid` | R | Pinned code family finance_responsibility_portions_responsibility_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1e1616a81e1e60582b_ck` — primary key: id
- `p_4cfed10c244090b93e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_20443385e38e47d866_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_e19f47847115f09f1a_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_91bab21075d05280a5_ck` — guard: CODE: responsibility_kind belongs to finance_responsibility_portions_responsibility_kind at responsibility_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_95a5dc63da6f9b217c_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_3ed5ce435f7a3ea15c_ck` — guard: Canonical financial authority tuple has no overlapping active effective periods. Activation requires evidenced opening/source balance and approved cutover; external-authority balance does not create a parallel local posting. Responsibility portions do not exceed evidenced applicable bill/item amount; no automatic payer-to-patient transfer.
- `p_ee70d6d8f5f9aa1f7d_ck` — check: reference_kind_key = 'finance.responsibility_portions'
- `p_f830481ee2e7476358_ck` — guard: Code responsibility_kind and responsibility_kind_version_id either both null or same published family finance_responsibility_portions_responsibility_kind; no caller-controlled family.
- `p_1f05b9effeefd1ac9a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_e786ed7ff788c1d28e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a435589e73f1f63b2c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_72fb36ca334dacc70b_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c9b121148d8f227635_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8ad846d674e4960404_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_35351b6b290e77a79d_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_59deb13edc43333e01_ck` — check: responsibility_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6b0422ec5e2765e078_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_8ede25c56037b2b9a5_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9d9349bb7b44634c55_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_085030c4d453b53cad_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5fcd795390fab88929_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_cf31fb595d4a1990b4_ck` — check: accepted_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_814962db16b36a90ef_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94d05e01407a0dbe3e_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_880aec27bbecb51207_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_898c730015ba6ec955_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c76857f1df15f41f68_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ad93399b2a01061408_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f77f893dcedd754ad7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6eb67b39811a966207_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_63395e798f430cfde6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5a0bf260b08331bd94_fk` | `data_space_id`, `bill_id` | [finance.bills](07-finance.md#finance-bills) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d8f42cff72dcbab3b5_fk` | `data_space_id`, `bill_item_id` | [finance.bill_items](07-finance.md#finance-bill_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_158c4970c6bc1814d4_fk` | `data_space_id`, `responsible_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d908bcca8bda070a3e_fk` | `data_space_id`, `coverage_id` | [funding.coverages](08-funding.md#funding-coverages) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0627fccf43793f1a20_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ae9c94ffaa191a2bfb_fk` | `responsibility_kind_version_id`, `responsibility_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_79003c7bc4a7a49f3d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d5fcc070eb8bc65822_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b3e2bd21608ae48047_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_27891577f3e5073f41_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c531641ac66021800c_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_82441d6b2d480c7e1a_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_df41570c8eeeb3fedc_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_ce8ed45b23ed4e52e9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e7c58943ab2a809ab9_ix` | `data_space_id`, `bill_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: bill_id |
| `p_545eef8f7b4f49bc9b_ix` | `data_space_id`, `bill_item_id`, `id` | false | bill_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: bill_item_id |
| `p_eac57014b3814d1a6a_ix` | `data_space_id`, `responsible_party_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: responsible_party_id |
| `p_0ed51b3091d9cddc82_ix` | `data_space_id`, `coverage_id`, `id` | false | coverage_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: coverage_id |
| `p_bd90abdf313a9a15f2_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-source_balance_snapshots"></a>

## `finance.source_balance_snapshots`

One as-of balance from a named authoritative source

**Ownership:** business. **Coverage:** C28. **Specification wave:** W1. **Registered public-ID kind:** `FSBS`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `as_of_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `balance_amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `responsibility_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `verification_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authority_period_id` | `uuid` | R | `finance.authority_periods`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `bill_id` | `uuid` | O | `finance.bills`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.source_balance_snapshots; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_d947731094e4355b8c_ck` — primary key: id
- `p_e92c1fbd31e021af09_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_b3820562b61fce1bae_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f4de4205ea304358eb_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a0f40e9eee0b06fed9_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a1d124fc552383375e_ck` — guard: Canonical financial authority tuple has no overlapping active effective periods. Activation requires evidenced opening/source balance and approved cutover; external-authority balance does not create a parallel local posting. Responsibility portions do not exceed evidenced applicable bill/item amount; no automatic payer-to-patient transfer.
- `p_7ac2029b9c214df318_ck` — check: reference_kind_key = 'finance.source_balance_snapshots'
- `p_57ad6212337c280813_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_af7882e15beba8ecc2_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_29883fa6a4aa727cd7_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d6cc23ebee567aded4_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8d9d3d8780a41af0d0_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f44877a76b0c87afab_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2f076e2900abbbd34e_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2536239a8fe7d51ceb_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_94c697761adcb04468_ck` — check: as_of_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1fab192be9624ecdc4_ck` — check: balance_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_e3e0b612177a1d59da_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3eb6e11302c7026e3a_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_27d09ff929d2d3fb62_ck` — check: responsibility_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a1488e86d12c699d66_ck` — check: verification_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_155a6fc73caee9eb70_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3aada5c4cce696c63d_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_8bd5fbce36416830b8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6a13d303ee9fb1ae83_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a6cdb606ea584f1e6c_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_57b421d49ee524f982_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f7585a753ff3840745_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9bf0c54e5f81210f81_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a8e8be7e713317beaf_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c079fa4bf4f2c9b7dc_fk` | `data_space_id`, `bill_id` | [finance.bills](07-finance.md#finance-bills) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cebd71ccd8f89d21b5_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9f2f132f0e37017e40_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9d9cbb5270c9dbfeb8_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a3721bf04476f3ad95_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_875e05f1c3e10030e3_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e1fc67ffb22270eab7_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_da62e69e2154052a61_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_71dab2e8b01abd2553_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_8ed0f12e6d4081c236_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_313c8fbc8e7d7b981b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_365ec22aa892cb53c6_ix` | `data_space_id`, `authority_period_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_d8b010282bc8d0d662_ix` | `data_space_id`, `bill_id`, `id` | false | bill_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: bill_id |
| `p_aec80c7205920b5448_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_2f6046463f33cdfbbd_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-balance_reconciliations"></a>

## `finance.balance_reconciliations`

One compared balance scope with explained differences

**Ownership:** business. **Coverage:** C28. **Specification wave:** W1. **Registered public-ID kind:** `FBR`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `compared_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `local_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `difference_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `timing_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolution_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `snapshot_id` | `uuid` | R | `finance.source_balance_snapshots`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `authority_period_id` | `uuid` | R | `finance.authority_periods`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.balance_reconciliations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_178a585e45943bf273_ck` — primary key: id
- `p_010edc034c1bd54f56_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_821e241458ca46fa8b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d7f81b443890f14056_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_febeb69c40a927f0a5_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8d0e13d886c3407d4c_ck` — guard: Canonical financial authority tuple has no overlapping active effective periods. Activation requires evidenced opening/source balance and approved cutover; external-authority balance does not create a parallel local posting. Responsibility portions do not exceed evidenced applicable bill/item amount; no automatic payer-to-patient transfer.
- `p_0be07042a9ed2082cc_ck` — check: reference_kind_key = 'finance.balance_reconciliations'
- `p_5831041f235f0e4425_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8aaa03849919be9ab8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ae6f95f6a20a7669c1_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5e2013f71771b30271_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_59faeb17f242225476_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4bb33ef3837c1f1172_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5b4fb7a007bbdb72a7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_95f6baad5400750ac4_ck` — check: compared_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_be33d96f5845821b65_ck` — check: source_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_210ea5733d0a7518d6_ck` — check: local_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_d413e672ed990500af_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ec5a9b9acca78f262a_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_15702f8d652dcdb68f_ck` — check: difference_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_09208a1f1a6f98dc5d_ck` — check: timing_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6bf4cfbd14a56e2a6e_ck` — check: resolution_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6415d0cc679865b384_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_13f2093e4bb859d013_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_6889b6c3aa0197caa4_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d75ae94c302fb68fae_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6f018f57deaf144b5f_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_63dbe2db7fe50d9b12_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0f83b6b48ae5f5188d_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e61f0aabf06e9dc8c0_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_de05ae112cb09e9e93_fk` | `data_space_id`, `snapshot_id` | [finance.source_balance_snapshots](07-finance.md#finance-source_balance_snapshots) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_89dc60664066e96087_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fa899a133f3da5d96a_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_83c75e27962fcb08ed_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_0253120eca5ff91529_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_608a3cedb77a30613f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bc4c965340e587b600_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_433d1477d119917af3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_81b94caaf94e698398_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3aa9143f85638b66f3_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_966ab64d0751bedf7b_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_78b02bff8cfea71420_ix` | `data_space_id`, `snapshot_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: snapshot_id |
| `p_ee7e2a31ddfe848650_ix` | `data_space_id`, `authority_period_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_6c82a0c0bf745c523f_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-effect_versions"></a>

## `finance.effect_versions`

One immutable proposed financial effect revision

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FEV1`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `effect_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `payee_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_revision` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effect_digest` | `bytea` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `proposed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authority_period_id` | `uuid` | R | `finance.authority_periods`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `source_reference_id` | `uuid` | O | `platform.record_references`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `target_revision` | `bigint` | R | Revision sealed into the proposed effect; must match at execution. |
| `recipient_party_id` | `uuid` | C | `organisation.parties`; Required for party-directed payout; never derived from a shared phone. |
| `recipient_context` | `text` | C | Exact source recipient/payment destination facts when no party association; not bank secrets. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.effect_versions; immutable. |
| `effect_kind_version_id` | `uuid` | R | Pinned code family finance_effect_versions_effect_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_b11fdf6fc74fc4dc8d_ck` — primary key: id
- `p_21f74067aca049ebec_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_eebd3e7a3bdd0fbe5d_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_25ed14e5fe2a7eceb8_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_0d84778e3b2d15c5fe_ck` — guard: CODE: effect_kind belongs to finance_effect_versions_effect_kind at effect_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1df41f981a500eefba_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5dfd5e6d526df15cee_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_a7d9a9ce9f036d4d74_ck` — check: reference_kind_key = 'finance.effect_versions'
- `p_6480b9f04aedcfc4ed_ck` — guard: Code effect_kind and effect_kind_version_id either both null or same published family finance_effect_versions_effect_kind; no caller-controlled family.
- `p_d480109468e09c3381_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ddc372c7b004e9747a_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5c015a5d120abbdd76_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9aca7d36a936dd3def_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9acb640d99f46ab5e2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ef21fb77c4084d3d0e_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c9cf819ffd4361b5ba_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_961ac8d917ebc7810c_ck` — check: effect_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3495ecd9db8859729f_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_ba58ffcd2d6d5ffaa3_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8e4b47ed71eb200271_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_af7d1676cf6d6fc518_ck` — check: payee_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c2c206458797bf1dd7_ck` — check: source_revision is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_16a9f90507b7b85b76_ck` — check: proposed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dcd0d3d3f8cd591c88_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_be37335429303dd82c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f1e39754c29ddff330_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f7bc6d573d3c07105d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_22d890c983dd21bfa8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5714ea5cb3f42c149e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_edb9d840345a6d5bf0_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_eaecae3fb413aa9ff2_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8266bda2dd50540646_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_41948fe711cc21ccd6_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1528fd6b2f04496923_fk` | `source_reference_id` | [platform.record_references](01-foundation.md#platform-record_references) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3df54479c052fa0a33_fk` | `data_space_id`, `recipient_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d4fb4a4ac3422bd73b_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6801aed76bd2dfd192_fk` | `effect_kind_version_id`, `effect_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_0b5f50b7c12cb1f93a_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ecbc096b5eef7ce4c3_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_0aadccc1c093dbdb87_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_82cdd4c2beeeb7e686_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_ffe0a8850c57fe2946_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_b76fffa1cf48335953_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e07275765c1a81c7ff_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_64616092f2cab04ac5_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_2c1fbbebd2d7237a08_ix` | `data_space_id`, `authority_period_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_82885ede2a92d9b8e8_ix` | `data_space_id`, `source_reference_id`, `id` | false | source_reference_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_reference_id |
| `p_7015898508020dd6cc_ix` | `data_space_id`, `recipient_party_id`, `id` | false | recipient_party_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: recipient_party_id |
| `p_ae013c8cd6c85ea457_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-movement_evidence"></a>

## `finance.movement_evidence`

One externally claimed/confirmed/failed/reversed money movement

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FME`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `movement_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `money_direction` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `realisation_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `collection_id` | `uuid` | O | `finance.collections`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `refund_payout_id` | `uuid` | O | `finance.refund_payouts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.movement_evidence; immutable. |
| `movement_kind_version_id` | `uuid` | R | Pinned code family finance_movement_evidence_movement_kind; code and version either both present or both null. |
| `money_direction_version_id` | `uuid` | R | Pinned code family finance_movement_evidence_money_direction; code and version either both present or both null. |
| `realisation_state_version_id` | `uuid` | R | Pinned code family finance_movement_evidence_realisation_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_89e53abf1ea78583c4_ck` — primary key: id
- `p_c71540f5bf7e7e2aea_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_181c52f855a6f85693_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d0e2cd138236e039c0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_2ab68020a742fe8f92_ck` — guard: CODE: movement_kind belongs to finance_movement_evidence_movement_kind at movement_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_684411ba56fca47379_ck` — guard: CODE: money_direction belongs to finance_movement_evidence_money_direction at money_direction_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_73c58f915bdf98ba17_ck` — guard: CODE: realisation_state belongs to finance_movement_evidence_realisation_state at realisation_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_d6b97699baf07c74cc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_baa91f156dde4b80c0_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_81ecf6af617f535831_ck` — check: reference_kind_key = 'finance.movement_evidence'
- `p_2ff8e4d08656f9e4c7_ck` — guard: Code movement_kind and movement_kind_version_id either both null or same published family finance_movement_evidence_movement_kind; no caller-controlled family.
- `p_e4ae21eb93cc702fce_ck` — guard: Code money_direction and money_direction_version_id either both null or same published family finance_movement_evidence_money_direction; no caller-controlled family.
- `p_61b7bded48f130fcbc_ck` — guard: Code realisation_state and realisation_state_version_id either both null or same published family finance_movement_evidence_realisation_state; no caller-controlled family.
- `p_2bd353c5676718239c_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_461059c9530d6c5994_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1af85baa2934f17b8f_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a1c755c0cfcdc253a0_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_517610b3787305be44_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_79bc965a8901a339ab_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fde565a265854e4769_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9af995e5193bd71e16_ck` — check: movement_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ccb19cadecb2a462c0_ck` — check: money_direction is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_952ae1f49a1134ac14_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_9fc126e6fc82f55680_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69c1e51d1bb20a2cb8_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_e3f7354f3b3dc1c80b_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e68c251f259b581a36_ck` — check: realisation_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bb3aad938260af21d6_ck` — check: source_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7fd1c9f773e71b47a0_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bf90cc813eb3dbdba8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_938b8fe120f085c125_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3c86ba9950fb03b470_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5b7aaf0fa5a58160fb_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_14c7ef6eecb4894fe7_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_01429632cffccdf1e1_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_36a89d0a7f3283d883_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_26da53641411a8887e_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_69feac4963a5efb2a9_fk` | `data_space_id`, `collection_id` | [finance.collections](07-finance.md#finance-collections) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1e091ead2915c13552_fk` | `data_space_id`, `refund_payout_id` | [finance.refund_payouts](07-finance.md#finance-refund_payouts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8f3613c832e401f0fa_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a9f43fb9141aaa4d9f_fk` | `movement_kind_version_id`, `movement_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_94eca66a63d5515a9a_fk` | `money_direction_version_id`, `money_direction` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_5c2ac2c13f6e662cc5_fk` | `realisation_state_version_id`, `realisation_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_77081b3dbd666e6ed0_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a6d7094c331a24622e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_368f27766edf5368c0_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_98e3f71d1a1891f860_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_79f43a6ebe98402c19_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_55a026fe8aa741be95_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_969dad44b5c168bae5_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2e3706b0471d963556_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_40f07b37cda32f08c3_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_215154efc3b2f2e87a_ix` | `data_space_id`, `collection_id`, `id` | false | collection_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: collection_id |
| `p_38af24a65c7214f647_ix` | `data_space_id`, `refund_payout_id`, `id` | false | refund_payout_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: refund_payout_id |
| `p_6c795c9b324d829001_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-allocation_corrections"></a>

## `finance.allocation_corrections`

One explicit reversal/reapplication of an allocation

**Ownership:** business. **Coverage:** C29. **Specification wave:** W5. **Registered public-ID kind:** `FAC1`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `correction_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `corrected_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reason_text` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `original_allocation_id` | `uuid` | R | `finance.payment_allocations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `replacement_allocation_id` | `uuid` | O | `finance.payment_allocations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `effect_version_id` | `uuid` | R | `finance.effect_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.allocation_corrections; immutable. |
| `correction_kind_version_id` | `uuid` | R | Pinned code family finance_allocation_corrections_correction_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_96f9b53c0065298805_ck` — primary key: id
- `p_e3518e2513fde28c0e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_1b3cbbf82703cb17fe_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d4163298bb31a64b8c_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_22503556199fc4863d_ck` — guard: CODE: correction_kind belongs to finance_allocation_corrections_correction_kind at correction_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_1a23478c42715a2d80_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0c84ef894e2860b32b_ck` — guard: Lock original collection/allocation/effect before conservation checks. Confirmed incoming portion >= net applications+confirmed refunds and pending reservations as applicable; correction reverses original before reapplication. Exact currency/recipient/effect revision and known positive amount for actual application/refund. No duplicate operation/source effect.
- `p_482d15cf92d1985184_ck` — check: reference_kind_key = 'finance.allocation_corrections'
- `p_0b0d062dae5acd936e_ck` — guard: Code correction_kind and correction_kind_version_id either both null or same published family finance_allocation_corrections_correction_kind; no caller-controlled family.
- `p_e951f6d9a02d657fdc_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_20fb3b2130358b77fd_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8040cd8084e4b56dae_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2f45be142568aaab1a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9dac64722a14c64fe8_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b7eb5f011d726acbbb_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6004ceee30b068fcb1_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2a17d160b4f01438c0_ck` — check: correction_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ac96b0114694b6ad7d_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_b5dbc2a5220599d6ac_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cd15edd2f7bbcda4c3_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_23f1cf5d2debe8916a_ck` — check: corrected_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f33b3b8952a551d27d_ck` — check: reason_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3d990c5aaed8ade9a7_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c2e9a5871b531f8d6_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_47a82de0d392db4928_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a829a7c577f882d973_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8f5f57a4358cb110b8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f99c3ebb3ee2a3fc50_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c08d0057ba41a96965_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_34e3edd8fa00cbab66_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0ecffe7f2626e92324_fk` | `data_space_id`, `original_allocation_id` | [finance.payment_allocations](07-finance.md#finance-payment_allocations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_cbaf03680c7a0f26fc_fk` | `data_space_id`, `replacement_allocation_id` | [finance.payment_allocations](07-finance.md#finance-payment_allocations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f298effb400e6e8ac7_fk` | `data_space_id`, `effect_version_id` | [finance.effect_versions](07-finance.md#finance-effect_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d2cfb3bc53a7eccb68_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_790d327debd50ed330_fk` | `correction_kind_version_id`, `correction_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_7c4033bd03748fb7d0_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_dc1b723b1cd1170d7d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_00d07f14cf81e7b9d9_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4c6f229c978d6601cd_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_cded90626dada9743b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d4e5ac2ae0ab24b3f0_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_3c109299f739d549a7_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_8648391a134af1e298_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_9234054ced31dbd316_ix` | `data_space_id`, `original_allocation_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: original_allocation_id |
| `p_49e9f92bbc86ec261f_ix` | `data_space_id`, `replacement_allocation_id`, `id` | false | replacement_allocation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: replacement_allocation_id |
| `p_017a27bd88b0f0e145_ix` | `data_space_id`, `effect_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: effect_version_id |
| `p_13e0ebc3a6e8325124_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-ledger_accounts"></a>

## `finance.ledger_accounts`

One effective account in an explicitly selected accounting scope

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FLA`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `account_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `account_name` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `account_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_policy` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authority_period_id` | `uuid` | R | `finance.authority_periods`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.ledger_accounts; immutable. |
| `account_code_version_id` | `uuid` | R | Pinned code family finance_ledger_accounts_account_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_17c405b34ed6f4353c_ck` — primary key: id
- `p_8ff5e2dd3122c317ac_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3349347ac66aeac754_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_d28fdfb082c3fe0742_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_01f4a105c038845bc6_ck` — guard: CODE: account_code belongs to finance_ledger_accounts_account_code at account_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_229b674bd12eb7e6e5_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0c5272817b85e60963_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_3d4c4c12de7dba0719_ck` — check: reference_kind_key = 'finance.ledger_accounts'
- `p_a9dbf0b1a3d028750e_ck` — guard: Code account_code and account_code_version_id either both null or same published family finance_ledger_accounts_account_code; no caller-controlled family.
- `p_53f70510189f8a4b99_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_319689ae631768c2b9_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0910afbd8dc5d693b5_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_647a30663cf4863f4d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3245b1f86e4a436e14_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1716f61fc725355fcc_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f266866dbb34e52084_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0bd9b56723fa7decaf_ck` — check: account_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7451fdb90003ba6848_ck` — check: account_name is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f474240890ffec44a4_ck` — check: account_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dba3d1505fe3ebcd6d_ck` — check: currency_policy is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3b7b61e550e453fa99_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a16f950d1dfb33285b_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0ef91adde975898746_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ae2d6a5554e5844f77_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6ad99cfc97a00bceab_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_f9fb745bd88f2ae337_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a271aa7dfc5500d485_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_44d61359a976785c2a_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d5fb00b426a7fcb801_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ecaa5bc3e31f40c3a4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_33cfa29b384eb6b284_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dcc7eab2b23a031b86_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_70de569c08c02d1589_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4f127a8f6bb9388c41_fk` | `account_code_version_id`, `account_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_3722a0ee537e06f3f5_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_a211dc02bcd8b25e4e_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d60b5d26c46945570f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_a061a53b496b86b12a_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2050a6afbb8c204a81_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_d102a16efa1957ec51_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_755c1b0af02756aa12_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0ca1dd920822f693d9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_68003a2e02aae403a4_ix` | `data_space_id`, `authority_period_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_b135501f80478fc2be_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-journal_entries"></a>

## `finance.journal_entries`

One controlled posting or reversing financial event

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FJE`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `occurred_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `posting_date` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `journal_purpose` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_event_key` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `posting_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authority_period_id` | `uuid` | R | `finance.authority_periods`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `reverses_entry_id` | `uuid` | O | `finance.journal_entries`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `effect_version_id` | `uuid` | R | `finance.effect_versions`; Exact approved/authorised effect material. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.journal_entries; immutable. |
| `posting_state_version_id` | `uuid` | R | Pinned code family finance_journal_entries_posting_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1cb4fcd11bb52a3271_ck` — primary key: id
- `p_ff4d11025be5273456_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e7490be993539d00ab_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_0a39ba1f7937d7a6fb_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_a5f2c66f7539baeba2_ck` — guard: CODE: posting_state belongs to finance_journal_entries_posting_state at posting_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_87c8d04e5652f9140b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_0ceb1a01dd2faab09b_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_f345bb6c71424c9faf_ck` — check: reference_kind_key = 'finance.journal_entries'
- `p_d20dd8a6c951b875dd_ck` — guard: Code posting_state and posting_state_version_id either both null or same published family finance_journal_entries_posting_state; no caller-controlled family.
- `p_4f67021ad5e0e2ff90_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_b15c93535933ce2aba_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_69c6a6f5ab13a670d2_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7684158e88871c4502_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd0be58532c7f49662_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_36469ba7299a5c6c51_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f893b7b5e4a49c893_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_36d93f698a11a83b49_ck` — check: occurred_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5b1c24b249b889e880_ck` — check: posting_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_db54150fe06b40b590_ck` — check: journal_purpose is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92fd7aa2e36c767077_ck` — check: source_event_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cb92dacaf40791e950_ck` — check: posting_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_992909c174126d48f7_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ddc33d4ee802d8a6f2_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_94a727a21c995925d1_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_7c0d8c27a291140d1c_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_60ac02a858de8234c4_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_13c03637c5d302e186_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_2c35f0efc11131fa3e_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_db850087f27f596420_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b2a5140e4b68fbabd4_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0f364b024dbddb3222_fk` | `data_space_id`, `reverses_entry_id` | [finance.journal_entries](07-finance.md#finance-journal_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_64a83ab660367ab2ac_fk` | `data_space_id`, `effect_version_id` | [finance.effect_versions](07-finance.md#finance-effect_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_bb58dffe7a0bca891c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f044f8dae3e20004c1_fk` | `posting_state_version_id`, `posting_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_26b24f1fd721463435_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_da4e9f41c2c18c9bca_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8916887bf482fb5b2f_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_3ceff29cdd7f1bdfc2_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_768baf6b71d8507e8f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0fc090edbdda88c0fc_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e059ee88521048bbe4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e29a66cbad900bf2e3_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_6717f38f5250b47af8_ix` | `data_space_id`, `reverses_entry_id`, `id` | false | reverses_entry_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: reverses_entry_id |
| `p_d9f6043573d2986162_ix` | `data_space_id`, `effect_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: effect_version_id |
| `p_1bd0bf3a29381b36ec_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_644d203ef95c988df3_ix` | `data_space_id`, `authority_period_id`, `source_event_key` | true | none | Reviewed exact association/source-version/idempotency uniqueness; null handling remains explicit in source/key rule. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-journal_lines"></a>

## `finance.journal_lines`

One account-side exact amount in a journal

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FJL`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `line_side` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `functional_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `conversion_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `journal_entry_id` | `uuid` | R | `finance.journal_entries`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `account_id` | `uuid` | R | `finance.ledger_accounts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `responsibility_id` | `uuid` | O | `finance.responsibility_portions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.journal_lines; immutable. |
| `line_side_version_id` | `uuid` | R | Pinned code family finance_journal_lines_line_side; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_8ff09ef5e3f48ecbcf_ck` — primary key: id
- `p_f307b830c34dcfcde3_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_ea5bda7e09b6a7a97f_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_86693a432399c2eb20_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_88eeb3486691fffb96_ck` — guard: CODE: line_side belongs to finance_journal_lines_line_side at line_side_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6f0f361c70be28f8ed_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c4807a3774714207da_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_2ce07ab9f96b2bdb9a_ck` — check: reference_kind_key = 'finance.journal_lines'
- `p_284e0912e54dc445e9_ck` — guard: Code line_side and line_side_version_id either both null or same published family finance_journal_lines_line_side; no caller-controlled family.
- `p_0975a1a404c7276576_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_0b1050386bd2e2d8c6_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ec11ca0a95c654d34a_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c78d792341fb6fde4a_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_10b8945aa32e6fdde2_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b78af18f64d71be6f1_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c55dd9fce4d1772ae7_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_88a50f8b0405f235f7_ck` — check: line_side is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c07ec941bcc5839abf_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c6c18c02b67603b174_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_18c71f6ca32aacf199_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_e5a6670d659feecdcf_ck` — check: functional_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_0d24245b8a87e82278_ck` — check: conversion_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_28bfb388e9b33206f5_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_40ba1e0bcdb04561d6_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_54b4e38aec06f1b4f2_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c9f42748e1e946a16e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_337c70126dfbbeec13_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_908cbfa495bfbacc18_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5e1f1553f252349930_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_803096e0a23f3492ec_fk` | `data_space_id`, `journal_entry_id` | [finance.journal_entries](07-finance.md#finance-journal_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_58c24fded834773986_fk` | `data_space_id`, `account_id` | [finance.ledger_accounts](07-finance.md#finance-ledger_accounts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8de756029b934eeafe_fk` | `data_space_id`, `responsibility_id` | [finance.responsibility_portions](07-finance.md#finance-responsibility_portions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_7ea56f83134815a82f_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_56d34f4e206c314144_fk` | `line_side_version_id`, `line_side` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_8765c99bafdc676c39_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ddf32697f16066764b_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_1985719090ee2d7f44_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4026d473cc58a37c72_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_25f173b787377aa0dc_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2a21a488e83fd5c354_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_77396a05fc10912f3b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_dfddbd4ba7675e1bb8_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_ebbb84d662d1583016_ix` | `data_space_id`, `journal_entry_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: journal_entry_id |
| `p_7f4e7852e7c979edc2_ix` | `data_space_id`, `account_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: account_id |
| `p_ae7da04df1a04f537d_ix` | `data_space_id`, `responsibility_id`, `id` | false | responsibility_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: responsibility_id |
| `p_2223a5eda7b99b4898_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-bank_transactions"></a>

## `finance.bank_transactions`

One source bank/card settlement movement, not a patient allocation

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FBT`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `source_transaction_reference` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `value_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `posted_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `money_direction` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `source_batch_reference` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.bank_transactions; immutable. |
| `money_direction_version_id` | `uuid` | R | Pinned code family finance_bank_transactions_money_direction; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_32bd88b8bbd5598d67_ck` — primary key: id
- `p_300521edd270c47680_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_0d3a547a96b692ba8c_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6a52ce86d3013ad375_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_5c5b36e571bfd3bd5d_ck` — guard: CODE: money_direction belongs to finance_bank_transactions_money_direction at money_direction_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_34ecc630abd4641a93_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_321669964f1e13628d_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_81c227319959c1affd_ck` — check: reference_kind_key = 'finance.bank_transactions'
- `p_2aef5e5164b60c80de_ck` — guard: Code money_direction and money_direction_version_id either both null or same published family finance_bank_transactions_money_direction; no caller-controlled family.
- `p_3cdc867dfda5438aa5_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_d3d9fd16aab9d40604_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_10e1f64593aa6e41d4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_dc7df3cc38809e8b63_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_59c4c4267204dad7c4_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2c8a3522430a982f1d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dfb4f6eb21abc5903a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c39f1f13b5b100a00e_ck` — check: source_transaction_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b9fad8f90c2ff9c163_ck` — check: value_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_44e92c6fd72110eca5_ck` — check: posted_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6c73fe97048f1b1a83_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_5a089c89e323c82542_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8cb405b2122f17caa7_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_186e541094c915da1b_ck` — check: money_direction is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b4352a83de07c93b4c_ck` — check: source_batch_reference is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_56d530aa9e71606aa2_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a16e329fa11b2e9fb2_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_73be8c94b235dd4f6d_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_11f9d876867ee11f90_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ee337e513cfefb858e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4525cc99351debd859_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_cac313cf812ab9aad4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7c4e77cc4cec060f9_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_587cf20f17c1a17333_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_17190d97de29753942_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_078e2eb3ed4c589e35_fk` | `money_direction_version_id`, `money_direction` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_aa68e380bf2af8672c_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_73dfcf02228ded84ab_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_287a1d0a0d27a6220a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_d7986f38e282fab875_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_3959a31feba5e1220e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5d564a271ce296616b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_835bc5e9b51a3e1298_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_64e75183b1de7a3f08_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_fafbdb548d6f7837e0_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_83abea0de880d627c4_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-bank_matches"></a>

## `finance.bank_matches`

One explained matched portion between bank movement and money evidence

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FBM`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `matched_amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `matched_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `match_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `bank_transaction_id` | `uuid` | R | `finance.bank_transactions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `movement_evidence_id` | `uuid` | R | `finance.movement_evidence`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.bank_matches; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2d8d6cb32cc95ebd7c_ck` — primary key: id
- `p_f2e1d17e38830fc128_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_be9b43d339336dbac7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_9aad70c4cb2dc7c169_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_1b7d6debd1a387cfba_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b5acdadf9e6acfad2e_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_4889ce690fe9eb379d_ck` — check: reference_kind_key = 'finance.bank_matches'
- `p_3edb1fd55c9b1b301e_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_1dc94e456b0e71a0a8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_95bfdfc88904e13401_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2379501c67f2b63b34_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69669c88cc4ce2403f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fd05156eaf06196d5b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ff660f121aa6013576_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc89f780bd8e13fe4c_ck` — check: matched_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c3b8fda84dff8bc246_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1aea9d3c31201413c8_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_4e238d4dd880c61acd_ck` — check: matched_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_23983f103df60c75e6_ck` — check: match_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4c91dc91f8e596fe90_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c633ea1170c5312875_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_0b80b9ceeaf06bce53_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bb26e415f2816afbad_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4f569d591b6ca5a0a5_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d9dfef101fcd450227_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ed382233518f64b165_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_fe25e13b3b88dfb6de_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_629e4b5cdd7bbd60cb_fk` | `data_space_id`, `bank_transaction_id` | [finance.bank_transactions](07-finance.md#finance-bank_transactions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a05bdcf917309f2a17_fk` | `data_space_id`, `movement_evidence_id` | [finance.movement_evidence](07-finance.md#finance-movement_evidence) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dc5a8dbac44869c3bf_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_47d737bcd14ed21802_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6f4526f288909edcfd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_41bdc2273bdf571ad0_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_9165942f9c292e7892_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_29abb5f57c462014be_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_384a2b375109d1c616_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_f0fa94737592e91efa_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_9dac29d2559781b672_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_338e2fa69fb8b0b7e8_ix` | `data_space_id`, `bank_transaction_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: bank_transaction_id |
| `p_4b15fabaaaff852e1b_ix` | `data_space_id`, `movement_evidence_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: movement_evidence_id |
| `p_49a6c0e73bba63cb8b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-cash_handovers"></a>

## `finance.cash_handovers`

One cashier/custodian transfer and acknowledged amount

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FCH`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `handed_over_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `from_custodian_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `to_custodian_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `variance_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.cash_handovers; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_2f652e8527e752e65c_ck` — primary key: id
- `p_78ee667b578e048b73_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_e4fce74e3a6a7f2e5e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_3846ce45d379117789_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_6b181514bdc2a9451b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_42352bf5470074fe46_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_5d0c3f9fedf8ff551b_ck` — check: reference_kind_key = 'finance.cash_handovers'
- `p_48580d27e5feb70125_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c8606580e6f0e0c6d9_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5f600348ae8eaf637e_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_355bfd4db56c59fa16_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_cce6e6aa4a00adbe36_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bbb40dd73cbfb2b1d2_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3316970f15b0f208f9_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_734b1447a5c6f01a23_ck` — check: handed_over_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3e9682de7e17af68c4_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f2ec9694252c2ca3f5_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_27fda628b127ad804e_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8b3df8c86ca7bf68a3_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_64a41ce8f9bf6ed9f1_ck` — check: from_custodian_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4fbda4619d3ece35a0_ck` — check: to_custodian_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a8ce745c0d34049f96_ck` — check: variance_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9446574efffe2b7679_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_655de1c76196f6916a_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_c9c63efca57c9680de_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_fc8c78d6a126830177_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3820062bb3c4b0c1a3_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6ecfba846b1ec29771_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f6d40e3ab4d61657ff_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d49785953a109429b4_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_15a4fa9e66baf2e847_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_91a06f8a68cb0b6bff_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f098b8ead48b6953ac_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_6451324804dde4a7a7_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_632ca29efdd127864e_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_05074e54774f539567_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_4e4dbb840a995ef16f_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_794f5e38fec25b7250_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_efc5b1a95e82f32c5d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_0d025c57820122fca9_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_b7d5d12e12e7c678c0_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_2e55f6967300d58924_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-supplier_invoices"></a>

## `finance.supplier_invoices`

One supplier-issued claim for payment

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FSI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `supplier_invoice_number` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issued_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `due_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `supplier_party_id` | `uuid` | R | `organisation.parties`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `goods_receipt_id` | `uuid` | O | `supply.goods_receipts`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.supplier_invoices; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_5b5e155f767beb7e26_ck` — primary key: id
- `p_5c725f79d4b64f2dc6_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_9f133593d822ff75d3_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_f1d3cb29505c7035a1_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ea5ba33ac3f5f64078_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_c0f1b8e9f154788634_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_4d5a92b75e0fcb0d94_ck` — check: reference_kind_key = 'finance.supplier_invoices'
- `p_b881cc5fe3fdff7954_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_0e029d59798f2ea63d_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ee0c08bb9c9e5aa661_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c4988c9a521752768e_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1aa18c23bfb828ef83_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4bc73bdc10edea3284_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_66e8be4f86fe665f36_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_374c84bd7276548d0c_ck` — check: supplier_invoice_number is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7916176c94d4bb2652_ck` — check: issued_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3722cef87552d9ef2c_ck` — check: due_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_82d60d9713b012332e_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_7a441501f1e94348b2_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e187bbb87c7bef56b1_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_2f59de4b52bd13b434_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f298d7764caf083224_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_2a7da000921dbad815_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_e57a33d6cda52afdb9_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_53374aae0025172bbc_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d24d9d45abf9322a04_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1a9522512fa6b7dacb_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_22a2f1477abfd346fb_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_edc863d8a7028e3714_fk` | `data_space_id`, `supplier_party_id` | [organisation.parties](01-foundation.md#organisation-parties) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_a3e8bca7c961690390_fk` | `data_space_id`, `goods_receipt_id` | [supply.goods_receipts](06-supply.md#supply-goods_receipts) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_0669301186b493d9ee_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dbe004184caefafd5e_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c8e7a7f557c4e9606f_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_118359c383f521e221_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_3a3a90c4c72bd54da7_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_4ab27518c2e0c9dcf0_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_6c83305af09c1c0628_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_cb48eeca68a69337a6_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_842d2927135995d367_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2c2a591202fd23fdf3_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f69722d2fa653f0b27_ix` | `data_space_id`, `supplier_party_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: supplier_party_id |
| `p_ea9540a92eabd76ede_ix` | `data_space_id`, `goods_receipt_id`, `id` | false | goods_receipt_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: goods_receipt_id |
| `p_b4a2a67380f04f4d8c_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_900c99891dcafd15e1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-supplier_invoice_items"></a>

## `finance.supplier_invoice_items`

One billed supplier item reconciled to receipt

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FSII`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `billed_quantity` | `numeric(24,8)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unit_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `discrepancy_note` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `invoice_id` | `uuid` | R | `finance.supplier_invoices`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `receipt_item_id` | `uuid` | O | `supply.goods_receipt_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.supplier_invoice_items; immutable. |
| `unit_code_version_id` | `uuid` | C | Pinned code family finance_supplier_invoice_items_unit_code; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |

### Constraints and transactional guards

- `p_60c4f4c854609b49e9_ck` — primary key: id
- `p_876cbb5bea5b7f1812_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f659f85ec62ca7f86e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_e1c53614f157ced2b3_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_eadbd491fb5b6f66f3_ck` — guard: CODE: unit_code belongs to finance_supplier_invoice_items_unit_code at unit_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_5e953957bc8d8a84f2_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4e9ff4fe64ddf9fc82_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_18beaab4d85c2c4d06_ck` — check: reference_kind_key = 'finance.supplier_invoice_items'
- `p_0613b699fffc28e1f4_ck` — guard: Code unit_code and unit_code_version_id either both null or same published family finance_supplier_invoice_items_unit_code; no caller-controlled family.
- `p_2e2a54d4d0a8d7d148_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_41fcbaeaf06454ffd1_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8d9e8ce2d89369329c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3f46f9dd314ae1c0c1_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_babaf1dd5e02c95f42_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4538681f4c13ffe90b_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d498787f5401b30564_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eed7633b6df9298dc7_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_2cb15144c7618853bb_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58e10e09567d3ae192_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_0ac4e79cae1ce21aa0_ck` — check: billed_quantity is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_c0510b9c366e9a44ba_ck` — check: unit_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1c217f2ded84dd4f63_ck` — check: discrepancy_note is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4d0f6b5106c71f7718_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e5259a9617f15c2721_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_f2c4d891e12ebb8537_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_99a89eb6040e9abda8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4abd08e54619cfe5ca_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1e99ef60e4a7838134_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4ed1ecb9c3507547c8_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_977d6e1366deb5d590_fk` | `data_space_id`, `invoice_id` | [finance.supplier_invoices](07-finance.md#finance-supplier_invoices) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5143c1951c1cb1bc72_fk` | `data_space_id`, `receipt_item_id` | [supply.goods_receipt_items](06-supply.md#supply-goods_receipt_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ffc836360f5b471b83_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_de2b0a61167c2b636f_fk` | `unit_code_version_id`, `unit_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_400f35d6ccc804137c_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ae1b86dcf1f74af744_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8100d740718fd19aa0_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_8b48699c3cc8b234e8_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_47936ada5377361971_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_6188a69ca63cdd9e61_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_e51bf65d47ce876f83_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_e4380f522528f2686a_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_3bff74c2abd88b4558_ix` | `data_space_id`, `invoice_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: invoice_id |
| `p_840e48674bf5a45ae5_ix` | `data_space_id`, `receipt_item_id`, `id` | false | receipt_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: receipt_item_id |
| `p_7b49fabc777888b6e1_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-period_closes"></a>

## `finance.period_closes`

One financial scope/period close and its control evidence

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FPC`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `period_from` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `period_until` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `close_state` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `closed_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `opening_total` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `movement_total` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `closing_total` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `unresolved_items_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `authority_period_id` | `uuid` | R | `finance.authority_periods`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.period_closes; immutable. |
| `close_state_version_id` | `uuid` | R | Pinned code family finance_period_closes_close_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_86efc6a28044e0c73c_ck` — primary key: id
- `p_6e717de986a02db3be_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_02764183267ec64898_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_6bbbb08dcbbc63301e_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_3ad2a0184b50112236_ck` — guard: CODE: close_state belongs to finance_period_closes_close_state at close_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a622a5210f7306d809_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_4708cbae65e09f9bd0_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_dec462d3b674c384d3_ck` — check: reference_kind_key = 'finance.period_closes'
- `p_83d64322c3b5bb24d9_ck` — guard: Code close_state and close_state_version_id either both null or same published family finance_period_closes_close_state; no caller-controlled family.
- `p_3585097cdeb246a19a_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_8cc64de2314e4950ad_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_993827396909e075a3_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1315552da4eb8bda38_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9f6a2ced1d6df57c82_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b3a78f0cc9462f5b56_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_92a5b02fcf9fab4f10_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_a4a0fe1d5ff31e8b68_ck` — check: period_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c26214f35b74974494_ck` — check: period_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_7d587fce7ff8ab793f_ck` — check: close_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0e2e4f84219c7a8ff7_ck` — check: closed_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_aef333863897af7dca_ck` — check: opening_total is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_a8b7c2f2ebb84ad2d8_ck` — check: movement_total is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_ed462219eb3901b6b3_ck` — check: closing_total is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_9f02df278063799a84_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_068fe572f0d18a51db_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_9e6008e29301c6942e_ck` — check: unresolved_items_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd1e50a8b5d88e216c_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5fa52a382234367d16_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_271c392d81a9cade6a_ck` — check: If both known, period_until > period_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_031d8bf96cce2c9109_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_adf50071c44367a68b_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_028f6badf93df3a02b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_005fad77f685cec4a4_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1726f79dcdfea720a5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_2ff7b7f10cf901c5d7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4be7aadf15399f60df_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3667905d5f88576a31_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_09734240ef8568ff95_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_5590a91a66751b7506_fk` | `close_state_version_id`, `close_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_c766aac0650a9c6ed1_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_1560b68549c036a34d_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_2840f64f9526dff81a_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c547626fd61bf1aaff_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_b53cb34099a65b0c94_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_c192797e220b78fb84_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_74661d0f9ee64c7b4d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_04e9c40fe3618f3aa1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_46c0671a9ba09fbc08_ix` | `data_space_id`, `authority_period_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_601df4607bd1943913_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_06d9f6aec40114617d_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-receivable_items"></a>

## `finance.receivable_items`

One responsible-party open portion with a documented aging basis

**Ownership:** business. **Coverage:** C31. **Specification wave:** W5. **Registered public-ID kind:** `FRI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `responsible_branch` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `opening_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `outstanding_amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `aging_basis_date` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `next_action_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `responsibility_id` | `uuid` | R | `finance.responsibility_portions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.receivable_items; immutable. |
| `responsible_branch_version_id` | `uuid` | R | Pinned code family finance_receivable_items_responsible_branch; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_84ade3b7d31d2bdb75_ck` — primary key: id
- `p_f6365ee33a8f5a9d4c_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_87975157c37e997df2_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c2a5e2bc5a2174250b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_f15f62036187ed9af3_ck` — guard: CODE: responsible_branch belongs to finance_receivable_items_responsible_branch at responsible_branch_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a634c9c376ab82afb5_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_b8310134bd8b72b9be_ck` — guard: Receivable refers to verified responsibility portion, not payer nonpayment alone. Statement snapshot includes exact amounts/as-of/recipient; plan schedule is not collected money. Active dispute/secondary/reversal hold blocks applicable outreach, not clinical care.
- `p_ef8b16cb408f70bac5_ck` — check: reference_kind_key = 'finance.receivable_items'
- `p_e279143a65e604f245_ck` — guard: Code responsible_branch and responsible_branch_version_id either both null or same published family finance_receivable_items_responsible_branch; no caller-controlled family.
- `p_b3d2692424e696c69b_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_c7c5551ab9b7f9e79c_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_fb67b3b0414a7db1b4_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a296b3b14f74a9d115_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6b5d24bc67d6b4bfac_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ad59a40662a4562565_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1ced537ff17424db52_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4f406a8b204f76b196_ck` — check: responsible_branch is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7760bba86fd1474bd7_ck` — check: opening_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_f57e04c581a68aa13f_ck` — check: outstanding_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_4cdb88dc2a3be01ad3_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_dd2d14bc91aeff2554_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_d47243d86f950a52c5_ck` — check: aging_basis_date is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_a38bbb0e13e3d417b5_ck` — check: next_action_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ece3f0b4b4e59a3c10_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c11ec542b9b03970b7_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_69b237d04e9bfa1851_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9cffce7be53c0d4114_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c8140ef98099fd6854_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c3d811db3b1c5ced37_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_add1432e3e7337aaee_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_adea21fc2c918708db_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e7634053fb40dcb41d_fk` | `data_space_id`, `responsibility_id` | [finance.responsibility_portions](07-finance.md#finance-responsibility_portions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e3eafe2b331a26b2a9_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_e37362dd98b492fc3c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_4b4e5d52fef5ba6e13_fk` | `responsible_branch_version_id`, `responsible_branch` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_e5092d97b82be9f6ab_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_390aceb530741f9fcd_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_e9a3c058f49ec38675_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_5c46308f3501f68431_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_900d9fe1c5b2d65161_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_1446110c39522a627d_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7898c8a5b60d9c542d_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_5d82e83df92d3c9369_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_177fad1a6f884482e6_ix` | `data_space_id`, `responsibility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: responsibility_id |
| `p_3e7eb26c7379e3570b_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_978d87a2cda704136a_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_00ca2b38ca1394b53c_ix` | `data_space_id`, `responsible_branch`, `aging_basis_date`, `id` | false | none | Insurance/patient responsibility aging drill-down |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-statement_versions"></a>

## `finance.statement_versions`

One issued statement snapshot to a permitted recipient

**Ownership:** business. **Coverage:** C31. **Specification wave:** W5. **Registered public-ID kind:** `FSV`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `statement_period_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `statement_period_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `issued_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `opening_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `closing_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `recipient_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `patient_record_id` | `uuid` | R | `patient.patient_records`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.statement_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_9fecf2d9c4c436374c_ck` — primary key: id
- `p_89959a163c1bc1e8ac_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_c8d38bfa75aa475e90_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_695fcd13eb18c3c696_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_aee59be082f7383cdf_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_6e5c6431a32efae03e_ck` — guard: Receivable refers to verified responsibility portion, not payer nonpayment alone. Statement snapshot includes exact amounts/as-of/recipient; plan schedule is not collected money. Active dispute/secondary/reversal hold blocks applicable outreach, not clinical care.
- `p_50ef59ac0bb7027ad4_ck` — check: reference_kind_key = 'finance.statement_versions'
- `p_89fdfb01d877c41f14_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_2d50d0bffefbc9be55_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_10fc77823c0e592c00_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_97dda0bcb6474db17f_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2393d409ad5a67105c_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_233639d29ab0608f80_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_61c24019eef29d4f91_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d4f68b343cfc4e52a4_ck` — check: statement_period_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4b89ffbc40e9f65e5b_ck` — check: statement_period_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_defae4a967a483d756_ck` — check: issued_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4c7d3a64cc5d1a5876_ck` — check: opening_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_02f3aec92a61bb9406_ck` — check: closing_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_7b2b8486aab2cfa25b_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_eb9d94579269ea476b_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_78fdfdffe81d6f2033_ck` — check: recipient_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_954b36c6e8c0ab3d9b_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6d066e9ad18655fc21_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ab2a03485c21f3fe28_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8163b0bca762088a16_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b6fbc639e7e6875c27_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_47bc40bc60d4e25cc5_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_52294b344dd903aad4_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_04d3c35b98500e73a6_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f6eda2a6c462f60b29_fk` | `data_space_id`, `patient_record_id` | [patient.patient_records](02-patient-access.md#patient-patient_records) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_42deed76b9581d1748_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_090141203dfa9b8ee9_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_098b3481f0d3a503f4_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_f6703a683d057915d6_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fbea2dae24dfd70572_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_e9ba1993b7c1176bea_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_12e67eeca214818102_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_bea748b32fe4a69717_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_0e278274007d13ad8b_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_183dbae15f9b96ceee_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_af609f06662df885c2_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_713bd82b1e35412bcb_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |
| `p_78cf3608a01896b332_ix` | `data_space_id`, `patient_record_id`, `created_at`, `id` | false | none | Patient-authorised chronological history; not all-site automatic chart access. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-statement_items"></a>

## `finance.statement_items`

One receivable portion actually included in a statement

**Ownership:** business. **Coverage:** C31. **Specification wave:** W5. **Registered public-ID kind:** `FSI1`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `as_of_on` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `statement_version_id` | `uuid` | R | `finance.statement_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `receivable_id` | `uuid` | R | `finance.receivable_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.statement_items; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_a84232430b820f1c45_ck` — primary key: id
- `p_a80d1bfb1491968901_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_3ca2f4721d43e8171e_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_a739fe47f46e59e63f_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_772a1a77018e69d2bc_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_8908c39bb87859c1e6_ck` — guard: Receivable refers to verified responsibility portion, not payer nonpayment alone. Statement snapshot includes exact amounts/as-of/recipient; plan schedule is not collected money. Active dispute/secondary/reversal hold blocks applicable outreach, not clinical care.
- `p_b46978390883b0650f_ck` — check: reference_kind_key = 'finance.statement_items'
- `p_97bb74b4e05b5d2bda_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_dad5bad88f14db1849_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f71991795961df009d_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9616900e82cc8a629d_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_60a6285574024e4908_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_8f6b254e2adb3370d8_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d49fa72a2f54c5df62_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9de026f089f4504f3f_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_69d8153c68a1c51f9a_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1584b61abf612ff065_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_8d9e183d5dc2b858ff_ck` — check: as_of_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_761c21b5ba3fa63c08_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_01566511709b02bc74_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_fc75ba65746d586e2c_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b11c7ba85c71e51d86_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_ec6933ab68ec07e9a8_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_bcf5e95cd99459d79b_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dba4eb7a759532e79b_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_290c2a86f292ab106a_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_999e9114deef2c0566_fk` | `data_space_id`, `statement_version_id` | [finance.statement_versions](07-finance.md#finance-statement_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_dfbbc4774b4d01146d_fk` | `data_space_id`, `receivable_id` | [finance.receivable_items](07-finance.md#finance-receivable_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c19636bec43306fe46_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d48b81cac2811f3840_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_ff4487718a2e9f3cc7_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_b990ebf5548e68aa9b_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_83ea6ddcabab1f9994_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_8f1f6e3ad1efa111a0_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_9685873e818c1a7661_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_a00c7754f1723270cc_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_484c84b2a0683699f2_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_5b946ce8e6e1fc4116_ix` | `data_space_id`, `statement_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: statement_version_id |
| `p_efe8482aec1ac8d823_ix` | `data_space_id`, `receivable_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: receivable_id |
| `p_fdc189428f859d2f42_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-payment_plan_versions"></a>

## `finance.payment_plan_versions`

One accepted instalment arrangement version

**Ownership:** business. **Coverage:** C31. **Specification wave:** W5. **Registered public-ID kind:** `FPPV`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `accepted_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `total_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `terms_context` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `responsibility_id` | `uuid` | R | `finance.responsibility_portions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `evidence_version_id` | `uuid` | O | `records.evidence_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.payment_plan_versions; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_6441e5fcdef020a5af_ck` — primary key: id
- `p_7c5848d738df33fbc5_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_7763b7f4f93f3de9b9_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_8570f350f867140a37_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_07726e77b8a44009c4_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_823e23f6ce6ab76d4d_ck` — guard: Receivable refers to verified responsibility portion, not payer nonpayment alone. Statement snapshot includes exact amounts/as-of/recipient; plan schedule is not collected money. Active dispute/secondary/reversal hold blocks applicable outreach, not clinical care.
- `p_934f99ae647bd87363_ck` — check: reference_kind_key = 'finance.payment_plan_versions'
- `p_74ac69fc123d226901_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_fe25948c67b87af18e_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_1284d25309b14f29c6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_901f80e79a0a2f0442_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_151a48feeac682338e_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7cde94ade5f302c317_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c4e702d814d6992fa6_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2ed13f9a193b0fcfb4_ck` — check: accepted_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_124ed6700e15bf4f80_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_0a25694d04e10f3197_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8ca2ef29c5da75fed2_ck` — check: total_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_0885cd99fa8546ba6a_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_4c07a96de4c7e553a2_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_83b88e9186de7bf14a_ck` — check: terms_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_15e1dc0f91a0955a88_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_37ef0ec34c8870d0c3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_58c8aae79f5a7dcc3e_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_1fe505bca7e30e2819_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_0a73b8e94a3c410a49_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_aa5b1fcbdc602c2886_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_db1f9752bd53880e37_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c5bac5453364bbdaac_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_602680189d9c8ecd1c_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c47bce75b2781f034f_fk` | `data_space_id`, `responsibility_id` | [finance.responsibility_portions](07-finance.md#finance-responsibility_portions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_80eae52a8f8f90be31_fk` | `data_space_id`, `evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5bb71ee3c56941f44c_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_990ffc287073bd9444_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_910be68ddb526f1e47_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_7942eea9a28aa70f0d_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c7d92a52e835bf20f5_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_d08be4d0137dc9330b_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_53fb1f3b1cdd5faf24_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_136a80cae2c900d4ff_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_2d8f933ad6d8cca4fd_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_f3d4de488afaca1705_ix` | `data_space_id`, `responsibility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: responsibility_id |
| `p_d704e9d6ab4a3799af_ix` | `data_space_id`, `evidence_version_id`, `id` | false | evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: evidence_version_id |
| `p_03a854bcfab7254109_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-payment_plan_instalments"></a>

## `finance.payment_plan_instalments`

One scheduled instalment, not actual money

**Ownership:** business. **Coverage:** C31. **Specification wave:** W5. **Registered public-ID kind:** `FPPI`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `due_on` | `date` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `intended_amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `scheduled_state` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `plan_version_id` | `uuid` | R | `finance.payment_plan_versions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `allocation_id` | `uuid` | O | `finance.payment_allocations`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.payment_plan_instalments; immutable. |
| `scheduled_state_version_id` | `uuid` | C | Pinned code family finance_payment_plan_instalments_scheduled_state; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_7787d521a0a81a7221_ck` — primary key: id
- `p_f8ea6ef9a824624fb1_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_020a7cfb0a8b47f0a1_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_b1a1bef969183e4f07_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_4fd6ad31807a9c2512_ck` — guard: CODE: scheduled_state belongs to finance_payment_plan_instalments_scheduled_state at scheduled_state_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_7a0233ed8da0df66ce_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_a200fdfb4e31441428_ck` — guard: Receivable refers to verified responsibility portion, not payer nonpayment alone. Statement snapshot includes exact amounts/as-of/recipient; plan schedule is not collected money. Active dispute/secondary/reversal hold blocks applicable outreach, not clinical care.
- `p_67c7877222376ed15a_ck` — check: reference_kind_key = 'finance.payment_plan_instalments'
- `p_82bea9c0c81da48d8d_ck` — guard: Code scheduled_state and scheduled_state_version_id either both null or same published family finance_payment_plan_instalments_scheduled_state; no caller-controlled family.
- `p_242907c5a6d9f82edf_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_25acc521a4bfcacba8_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_3fe336cf9c19da2306_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_2220e00fd3786b4e4c_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6c5825f4459515f09a_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0ce1a1fc15f0a71b8c_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b6b6b06246da96072a_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d139413d2548388561_ck` — check: due_on is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_9c305d871cbf222751_ck` — check: intended_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_75d2e6f7af220e0de7_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_bf4a6007d314613799_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_968e916bc1401da72d_ck` — check: scheduled_state is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e215c6b3a60281073a_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_657cacddbfbf6a3bbb_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_b89f0e4d680acbd14f_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c3011cf0bb58d5a9bb_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_425be2b66442f8957b_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_417c5049fcd7362888_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_8298d5986737be3a31_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_679cf8840b03d3d8dd_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_25b9e51b04090f1b93_fk` | `data_space_id`, `plan_version_id` | [finance.payment_plan_versions](07-finance.md#finance-payment_plan_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ee17c1e071d08ccd15_fk` | `data_space_id`, `allocation_id` | [finance.payment_allocations](07-finance.md#finance-payment_allocations) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_5d2bb2437c45929153_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_1cd58ebc6ba49d9f95_fk` | `scheduled_state_version_id`, `scheduled_state` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_daa4f75932f074bfb9_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_d31d3b8f9c2958459c_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_aa73ee4d021e2ac03e_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_fae2505525f0ddbd7d_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_2a81bb94daf142d7b3_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_0efcb155071ff356d2_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_6aa17707b9b3a1192a_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_f110ba1857bc8da4e1_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_74f1f2494ffedd1fdc_ix` | `data_space_id`, `plan_version_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: plan_version_id |
| `p_d9de7bac90f20eecb1_ix` | `data_space_id`, `allocation_id`, `id` | false | allocation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: allocation_id |
| `p_2a2183384c1f2301f7_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-disputes"></a>

## `finance.disputes`

One disputed exact responsibility/charge portion

**Ownership:** business. **Coverage:** C31. **Specification wave:** W5. **Registered public-ID kind:** `FDD`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `raised_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `disputed_amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `dispute_reason` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `decision_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolved_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `responsibility_id` | `uuid` | R | `finance.responsibility_portions`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.disputes; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_81e8788228eeea8596_ck` — primary key: id
- `p_0d844cfbf8fd862812_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_dc98588dd1558c580b_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_332c2bfca09c6d560b_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_b34b8a176dbeca8295_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_456b2800b0c46e3245_ck` — guard: Receivable refers to verified responsibility portion, not payer nonpayment alone. Statement snapshot includes exact amounts/as-of/recipient; plan schedule is not collected money. Active dispute/secondary/reversal hold blocks applicable outreach, not clinical care.
- `p_937b335d96517d4a3d_ck` — check: reference_kind_key = 'finance.disputes'
- `p_85064736fa2c5bb4a4_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_95a764869aff589b61_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_6154352bb2fa485476_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_c94c6d6af16d8703a7_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_2b3a04c6cfaaade11f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_69caeb32c043df322d_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_f00b4935ffd8e4eed5_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b4b967e87d3e1a45e8_ck` — check: raised_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_8f3a610dc6be06d5fc_ck` — check: disputed_amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_01753e60f2730ffddc_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d5ca66bbe765b8d537_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_f18d9ee695fe913719_ck` — check: dispute_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_c88a9a345acf21637d_ck` — check: decision_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ea5053f0f107aedc85_ck` — check: resolved_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f2fe1675ce568e4c33_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d1db8aac52e7ecd2fb_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_ba3a6b52aedec3a925_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b329ddeb22d141b4f8_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c51b1352fe8b13d339_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_c1a04c00b514fe0a99_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_a0e426c05cc6ca46be_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_4f075dfed8e8d83de3_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b4d6e10b873138920d_fk` | `data_space_id`, `responsibility_id` | [finance.responsibility_portions](07-finance.md#finance-responsibility_portions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_8972b7a3342b0f5834_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_f1d4ebf3153b01f9ee_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d6f64f717c7bb6e412_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_68580a72ca8ca1bb49_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_7e4bbe045ee41961ba_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_f8a9aa604d18673247_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_c6ea8449efe129de1e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_5eca2b6a6fbf7af927_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_7df0da63c8884c8096_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_027885adaf3a2c5c24_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_0527d8f5bcde9d95fe_ix` | `data_space_id`, `responsibility_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: responsibility_id |
| `p_21047f74a3a3192251_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_7316a9a46ac79bcef5_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-outreach_holds"></a>

## `finance.outreach_holds`

One effective hold on a defined communication/collection scope

**Ownership:** business. **Coverage:** C31. **Specification wave:** W5. **Registered public-ID kind:** `FOH`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `hold_reason` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_from` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `effective_until` | `date` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `clearing_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `receivable_id` | `uuid` | R | `finance.receivable_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `dispute_id` | `uuid` | O | `finance.disputes`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.outreach_holds; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_1efcd250d80409d7f3_ck` — primary key: id
- `p_bf95915d2909cb897e_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_f8ecd19edd783be4f7_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_c464ca85b7836b0c85_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_ff95e0f013b633df6d_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_23f6760124e2528d75_ck` — guard: Receivable refers to verified responsibility portion, not payer nonpayment alone. Statement snapshot includes exact amounts/as-of/recipient; plan schedule is not collected money. Active dispute/secondary/reversal hold blocks applicable outreach, not clinical care.
- `p_189c36fbb8fb4907e9_ck` — check: reference_kind_key = 'finance.outreach_holds'
- `p_245497f1dbbb515a48_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_76d2af75a3af79eb05_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e660fbacbb3d21d91c_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_341c4ffbbc87134f66_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_5e7f7bde701ed59b9f_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_75bea1074fcfcc8d91_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_597af5f6ba90510c73_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e2598e761ee528455e_ck` — check: hold_reason is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9c5098638d83be74bd_ck` — check: effective_from is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_64b17a07dcb5fb8332_ck` — check: effective_until is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_d0cef1bb7670137456_ck` — check: clearing_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_adc22733e0649588ee_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_6e7a432dcbd4168502_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_e234a25032c5e3dc7e_ck` — check: If both known, effective_until > effective_from for the selected half-open local period. Original inclusive/partial source wording is preserved in evidence/source_timing_text; do not guess its conversion or activate unsupported local period.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_e2ce92523900ebddc8_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_d75e863b9a37b9e311_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_3aa1877e50eaeb54ff_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_64fe4f94a699647932_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6b244d0e3126be3f8c_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_47d8ac19265202e6d7_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_1a4c0e842b147ad2b3_fk` | `data_space_id`, `receivable_id` | [finance.receivable_items](07-finance.md#finance-receivable_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_b7c5b3fd7e0d87b745_fk` | `data_space_id`, `dispute_id` | [finance.disputes](07-finance.md#finance-disputes) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_3cffe4e0b7b5e1cb91_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_62490a85bf6e60465d_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_65cf578ef354d0d983_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_8a139212d9a8e23b42_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_cc4651874454eae65e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_227d67b587983f1f2a_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_95a08aad72e2852834_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_014d28270ecce4ee30_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_3b3bb514a8ea69f8d0_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_c19480e60c3f718aba_ix` | `data_space_id`, `receivable_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: receivable_id |
| `p_11d6cf2b0ba07002ea_ix` | `data_space_id`, `dispute_id`, `id` | false | dispute_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: dispute_id |
| `p_c87f1384b2f80104aa_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-supplier_payment_allocations"></a>

## `finance.supplier_payment_allocations`

One confirmed money portion applied to a supplier invoice

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FSPA`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `amount` | `numeric(24,6)` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `allocated_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `allocation_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `reversal_context` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `invoice_id` | `uuid` | R | `finance.supplier_invoices`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `movement_evidence_id` | `uuid` | R | `finance.movement_evidence`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.supplier_payment_allocations; immutable. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `authority_period_id` | `uuid` | C | `finance.authority_periods`; Required for locally posted effect; original outside claim may lack local posting authority. |
| `source_event_key` | `text` | C | Required for actual posting; scoped event identity, not content-only deduplication. |
| `journal_entry_id` | `uuid` | C | `finance.journal_entries`; Exact realised local posting when ledger is authoritative; absent for source-follow-up-only context. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_c3e579e738317bc699_ck` — primary key: id
- `p_c632a85cc4c56d9392_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_79770997d30cd04fdf_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_1e98f1872f67f073c0_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_7817376fb2630f86be_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_212299410afaefab72_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_7289e25b0cf62cfeaf_ck` — check: reference_kind_key = 'finance.supplier_payment_allocations'
- `p_8300b54c86974d4854_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_ae14b1cc7778164a79_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_f2898ec11dbaee8564_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5646399241b206bded_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_71501e6f6a7c452a41_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_fc09a16bf729f42613_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_74bb44d6b1fd083734_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_9a35dcda4def8fa1fe_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_581b35135cb7fd9651_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_26f959c97df53e66c1_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_9cd2ba4ac4569af7fe_ck` — check: allocated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_11a3ea9178709b1a77_ck` — check: allocation_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_0692e4a2b1534c5c23_ck` — check: reversal_context is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_65236c3a9c11dccc5e_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_3970c5cf3b98bf775b_ck` — check: source_event_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_1afe940ade499d7ab3_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_4bac642a2ed4c98549_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_b9dacc91337b405c21_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9cd0a9c48701a43814_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_9d4848fd6173bfa29d_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_663f4b514a9de9eea5_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_537164fb61a8301ce5_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_eda508ee1dc27783d7_fk` | `data_space_id`, `invoice_id` | [finance.supplier_invoices](07-finance.md#finance-supplier_invoices) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_c04ab40b75628c6868_fk` | `data_space_id`, `movement_evidence_id` | [finance.movement_evidence](07-finance.md#finance-movement_evidence) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ab9f504dbf012c65bd_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_6fe7e85f75ebc914d2_fk` | `data_space_id`, `authority_period_id` | [finance.authority_periods](07-finance.md#finance-authority_periods) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9cd8d4990479e083da_fk` | `data_space_id`, `journal_entry_id` | [finance.journal_entries](07-finance.md#finance-journal_entries) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_9fb13e6e1b1c3d88a9_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_824e9faef26a2e5b71_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_d5c9d16a9c0deec896_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_c2448ee13333eb157e_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_41c4c3c4b931e47b4e_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2dd1e309a7dc88925b_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_efe59499cadc742de4_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_042d35966a7dde8420_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_022cb88c84113186b8_ix` | `data_space_id`, `invoice_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: invoice_id |
| `p_6d9c1bcb76db623660_ix` | `data_space_id`, `movement_evidence_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: movement_evidence_id |
| `p_aabe61051dfa7ee99f_ix` | `data_space_id`, `authority_period_id`, `id` | false | authority_period_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: authority_period_id |
| `p_6d9abdc1e75b839118_ix` | `data_space_id`, `journal_entry_id`, `id` | false | journal_entry_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: journal_entry_id |
| `p_f1f520d4283d22b12b_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.


<a id="finance-close_exceptions"></a>

## `finance.close_exceptions`

One explicitly retained opening/close discrepancy with accountable resolution

**Ownership:** business. **Coverage:** C30. **Specification wave:** W5. **Registered public-ID kind:** `FCE`. **Typed context owner:** yes.

**Canonical input:** [inventory.json](../../../../architecture/database/coverage/inventory.json). This physical mapping selects storage representation; observed facts and proposed business meaning retain their canonical source status.

### Fields

| Field | Type | R/C/O | Target / meaning and condition |
| --- | --- | --- | --- |
| `id` | `uuid` | R | Trusted server UUIDv7; PK, version/variant check; immutable |
| `created_at` | `timestamptz(6)` | R | DB statement timestamp; immutable |
| `created_by` | `uuid` | R | `iam.actors`; Actual verified creator; immutable |
| `updated_at` | `timestamptz(6)` | R | DB non-decreasing mutation stamp; no-op unchanged |
| `updated_by` | `uuid` | R | `iam.actors`; Actual last writer |
| `public_id` | `text` | R | Immutable issuer-kind-minimum-eight-digit sequence |
| `identifier_namespace_id` | `uuid` | R | `platform.identifier_namespaces`; Allocator-selected; immutable namespace; namespace scope must match row |
| `public_sequence` | `bigint` | R | Positive, no cycle; renders public_id under table kind |
| `row_version` | `bigint` | R | Initially 1; guard increments actual mutations; not caller-editable |
| `data_space_id` | `uuid` | R | `platform.data_spaces`; Business-owned scope; cannot change. |
| `record_origin_code` | `text` | R | Versioned origin family; local action and outside report remain distinguishable. |
| `source_evidence_version_id` | `uuid` | O | `records.evidence_versions`; Exact supplied source; absence does not create a fake document. |
| `source_issuer_label` | `text` | O | Source issuer label if not associated; not verified identity. |
| `source_record_ref` | `text` | O | Original external reference within its issuer context. |
| `logical_operation_id` | `uuid` | C | `platform.logical_operations`; Required for new locally executed protected writes; externally imported historical rows link their accountable intake operation. Metadata/bootstrap uses its reviewed exception. |
| `exception_kind` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `amount` | `numeric(24,6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `currency_code` | `text` | R | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `opened_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolved_at` | `timestamptz(6)` | C | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `resolution_basis` | `text` | O | Known source/event value only; if absent retain source uncertainty. Local activation must satisfy the exact table rules. |
| `close_id` | `uuid` | R | `finance.period_closes`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `work_item_id` | `uuid` | O | `coordination.work_items`; Conditional exact relationship; see mandatory parent, subject and action rules. Do not fabricate outside-history links. |
| `record_reference_id` | `uuid` | R | `platform.record_references`; Owned unique context root created atomically with this record. |
| `reference_kind_key` | `text` | R | CHECK equals finance.close_exceptions; immutable. |
| `exception_kind_version_id` | `uuid` | R | Pinned code family finance_close_exceptions_exception_kind; code and version either both present or both null. |
| `record_origin_code_version_id` | `uuid` | R | Pinned code family record_origin; code and version either both present or both null. |
| `source_timing_text` | `text` | C | Preserve original partial/unknown milestone timing when exact source date/instant cannot be established; identify which milestone it describes. Never derive from audit time. |

### Constraints and transactional guards

- `p_9cb0adc3377bd41feb_ck` — primary key: id
- `p_64f36b988bf2eab1ce_ck` — check: id is UUIDv7/RFC variant; public_sequence and row_version > 0; updated_at >= created_at; immutable creation/id/public numbering; actual verified actor audit guard.
- `p_78dc0ee39c5735f64a_ck` — guard: No hard delete of referenced or issued facts; NO ACTION foreign keys. Retention/hold and any approved disposition are independent. Updates use expected row_version and current scope; append-only after the named issue/confirmation milestone.
- `p_33c8e34b998d341bda_ck` — guard: TYPED_OWNER: fixed reference_kind_key; composite (record_reference_id,reference_kind_key) FK; reference root has exactly one live matching owner at commit, same data space/global scope. Deferred static invoker guard locks root on owner/root changes; no arbitrary SQL or unchecked type/UUID target.
- `p_41e90e0137c1052b5f_ck` — guard: CODE: exception_kind belongs to finance_close_exceptions_exception_kind at exception_kind_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_963abcc24bd1a94e6b_ck` — guard: CODE: record_origin_code belongs to record_origin at record_origin_code_version_id; paired nullability and same family are enforced, unknown external codes are retained in source fields rather than guessed.
- `p_46750e41f9688554ba_ck` — guard: Posted journal balanced per currency/authorised functional treatment; immutable posted lines and reversing entry links. Account belongs to allowed authority scope. Bank matched amount <= remaining confirmed movement/bank portion and never posts another receipt. Close preserves explained nonzero balances/discrepancies.
- `p_13c852a48ed2e7b625_ck` — check: reference_kind_key = 'finance.close_exceptions'
- `p_391366881e565c5d8b_ck` — guard: Code exception_kind and exception_kind_version_id either both null or same published family finance_close_exceptions_exception_kind; no caller-controlled family.
- `p_2e78a62ac5fe0e0375_ck` — guard: Code record_origin_code and record_origin_code_version_id either both null or same published family record_origin; no caller-controlled family.
- `p_f9112649aead11fecb_ck` — check: created_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_ba284a11d207a038a6_ck` — check: updated_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_5c17192f6df7398957_ck` — check: public_id is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_b53d940ba3184e83e1_ck` — check: record_origin_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_de438209a7e9c1b491_ck` — check: source_issuer_label is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_7cc8b67e7e61c3a9fb_ck` — check: source_record_ref is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_127ef6149131205576_ck` — check: exception_kind is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_46dd15e7858c68c157_ck` — check: amount is NULL or finite (exclude NaN and infinities); actual positive/nonnegative limits follow the named event rule.
- `p_217720f96902e442ff_ck` — check: currency_code is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_ea92a3408647f091b7_ck` — guard: currency_code if supplied matches three uppercase letters in the registered currency catalogue; required with its known amount/price, permitted precision/rounding follows document/currency rule.
- `p_7dce5f9039e5256a2f_ck` — check: opened_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_4f967dce2ca94d475a_ck` — check: resolved_at is NULL or finite; no infinity sentinel for unknown/open timing.
- `p_e802eac3d8804d960f_ck` — check: resolution_basis is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_d2d8e6a42efc04efaf_ck` — check: reference_kind_key is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.
- `p_33b5c37139f011eeb8_ck` — check: source_timing_text is NULL or trimmed nonblank; source exact wording retained separately where whitespace meaningful.

### Concrete relationships

All declared FKs: NO ACTION on delete/update; deferrable, initially immediate unless the reviewed atomic operation explicitly defers named cycles. Business-to-business endpoints use same-space composite keys. Global/mixed endpoint relationships additionally obey the static scope/typed-owner guard.

| FK name | Local columns | Target columns | Index / scope contract |
| --- | --- | --- | --- |
| `p_a26811eafb5b478586_fk` | `created_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_dc4abecfa487b24baa_fk` | `updated_by` | [iam.actors](01-foundation.md#iam-actors) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_724e715976716f230e_fk` | `identifier_namespace_id` | [platform.identifier_namespaces](01-foundation.md#platform-identifier_namespaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_51665f0acd31334176_fk` | `data_space_id` | [platform.data_spaces](01-foundation.md#platform-data_spaces) (`id`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_73ce3ef42c53996939_fk` | `data_space_id`, `source_evidence_version_id` | [records.evidence_versions](10-platform.md#records-evidence_versions) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_d26e2c4a7aa9f2c117_fk` | `logical_operation_id` | [platform.logical_operations](10-platform.md#platform-logical_operations) (`id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_17ab742c8bd44ac93e_fk` | `data_space_id`, `close_id` | [finance.period_closes](07-finance.md#finance-period_closes) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_ec5c9fe87de8f330ce_fk` | `data_space_id`, `work_item_id` | [coordination.work_items](02-patient-access.md#coordination-work_items) (`data_space_id`, `id`) | Scoped referencing index declared; check leading prefix reuse before implementation. |
| `p_aff7d14f0b7d7e0745_fk` | `record_reference_id`, `reference_kind_key` | [platform.record_references](01-foundation.md#platform-record_references) (`id`, `target_kind_key`) | Covered by public/namespace/scope/reference index where applicable; audit actors/immutable code parents are restricted from deletion, so no automatic extra child index. Actual access history served by action audit index. |
| `p_270c22f2cd522ce4be_fk` | `exception_kind_version_id`, `exception_kind` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |
| `p_16bd18998c7c6cbf79_fk` | `record_origin_code_version_id`, `record_origin_code` | [reference.code_values](10-platform.md#reference-code_values) (`code_set_version_id`, `code`) | Immutable restricted catalogue parent; no separate low-selectivity child code/version index. |

### Indexes

| Index | Ordered columns | Unique | Predicate | Served workload |
| --- | --- | --- | --- | --- |
| `p_5473f623479deb3cdb_ix` | `public_id` | true | none | Exact public-ID lookup and immutable unique visible reference. |
| `p_fc25251c2297d9fb49_ix` | `identifier_namespace_id`, `public_sequence` | true | none | Atomic issuer/kind sequence uniqueness; record kind fixed per table. |
| `p_bdd585f2d333dae545_ix` | `data_space_id`, `id` | true | none | Concrete same-space FK endpoint; ID pagination tie-breaker. |
| `p_41dac7bf0372740100_ix` | `record_reference_id`, `reference_kind_key` | true | none | One typed owner of the exact root and kind. |
| `p_2e41510935df279196_ix` | `record_reference_id` | true | none | One domain row per reference root. |
| `p_0e7550c5d9c6cc0953_ix` | `data_space_id`, `source_evidence_version_id`, `id` | false | source_evidence_version_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: source_evidence_version_id |
| `p_550e4f1bcbe4191835_ix` | `data_space_id`, `logical_operation_id`, `id` | false | logical_operation_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: logical_operation_id |
| `p_e80691c48f8294db74_ix` | `data_space_id`, `close_id`, `id` | false | none | Scoped relationship traversal and restricted-parent dependency lookup: close_id |
| `p_1041eac4b2d8ce00f4_ix` | `data_space_id`, `work_item_id`, `id` | false | work_item_id IS NOT NULL | Scoped relationship traversal and restricted-parent dependency lookup: work_item_id |
| `p_a51e3fa3af93f232de_ix` | `data_space_id`, `created_at`, `id` | false | none | Bounded current-scope creation history and stable cursor; clinical/event-time metrics use separate fields. |

**Read/write boundary:** Use declared business/subject/parent filters and stable cursor; max interactive 200 rows. No raw PHI in normal application logs; no unauthorised count/detail/export.

**Activation:** Apply current RBAC+ABAC+relationship/field/approval contracts. Typed domain guard and source uncertainty rules precede local issue/post/release; actual RLS/guard/query-plan/concurrency proof remains future.
