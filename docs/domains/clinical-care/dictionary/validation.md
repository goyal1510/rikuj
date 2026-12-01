# Validation

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="cross-record-and-conditional-validation-rules"></a>

### Cross-record and conditional validation rules

1. **Reference/subject scope:** every UUID resolves to its stated target. Locally linked care records retain compatible subject/issuer context. Donor/recipient/related people and external source roles are explicit, not forced into one person. ID equality or a shared phone/name is not identity proof or permission.
2. **Dates and precision:** start/end ordering applies where actual instants exist; civil dates and reported/unknown source timing remain distinct. Initial updated_at/updated_by proposal does not assert a clinical event or clinical author.
3. **Paired codes and values:** clinical code needs its original coding system; quantity needs actual unit/context or a legitimate dimensionless basis; coded finding needs code+system. Finding result branches are exclusive, including a missing-result reason. Never treat null/false/zero/normal as equivalent.
4. **Revision lineage:** plan/evidence revision, intent replacement and specimen derivation have directed roles, no self-links/cycles, source basis and preserved history. Same target/code does not identify unchanged intent; actual work stays associated with its original source version.
5. **Actual/claimed work:** created/paid/booked/uploaded/signed fields do not create a performed-work/review assertion. Unplanned/imported work can lack a local plan/contact without losing actual subject/source/time/performer uncertainty.
6. **Device/material identity:** specimen derivatives, containers and physical device units differ from anatomical targets or product definitions. Unknown unit/catalogue stays unknown; source-reported use is distinguished from observed current use. No fake unit/serial/collection to satisfy links.
7. **Financial documents:** estimates are not bills and source changes do not automatically reprice prior work. Bill/item amounts/currency/responsibility must be supported; do not fabricate an itemised split from a bill-level source. Sum checks apply only to complete/additive source scope; recorded incomplete source remains explicitly unverified.
8. **Applications:** confirmed amount is positive, bill_item_id (if present) belongs to bill_id, collection realisation/currency/source scope is compatible, and source balances are not over-applied. Existing confirmed applications and actual returned portions are considered once; corrections/reversals require preserved history, not destructive replacement or a second posting.
9. **Refunds:** request, approved amount/payee basis, instruction and actual payout are different. Confirmed payout requires known amount/currency and realisation evidence. Verified original-source mappings must reconcile returned portions without exceeding available source amounts; a realised but unmatched source stays an unresolved reconciliation case.
10. **Clinical continuation:** zero outstanding/unapplied money, a cancelled slot or patient departure does not resolve deferred clinical items. Actual decision scope, communication, receipt and accepted responsibility remain their own records.
11. **Requiredness versus source uncertainty:** C fields are enforced for the stated assertion/pair, not a mandate to falsify missing source details. R fields must be genuinely known local capture facts or meaningful source uncertainty as explicitly allowed; public_id/real audit actor are system capture facts, not invented clinical facts.
12. **Access:** these field relationships do not establish ownership grants, representative validity, clinical permission, posting authority, record sharing or a clinical-care gate. Foundation scope and action policies must be resolved before a real API/database is deployed.

<a id="worked-fixture-checks-and-remaining-physical-design-gates"></a>

### Worked fixture checks and remaining physical-design gates

The existing [dental fixture](../consultation/README.md#dental-clinical-slice-worked-case) maps P1/P2 into plan_version and plan_revision_link; unchanged intent history is retained, changed B2r→B2 uses plan_intent_replacement_link, W-A1/W-B1 preserve work_plan_link to the actual P1 item versions. Targets/findings and exact evidence/reviews use their specific links. Bill/collection/allocation/refund records reconcile gross₹5,500minus₹1,000realised refund=₹4,500bills without completing deferred B2r. Story aliases are not real public_id examples.

Eye care reuses actual target/finding/plan/work meanings with its source-specific parameters and optional-unit device_use; rehabilitation preserves repeated sessions and independent goal/instrument/financial basis; specimen diagnostics adds directed derivation/custody and distinct report versions. The full 36family map and previous specialist candidate detail are not replaced by this dictionary. This is the ERD slice's logical contract, not a full all-specialty implementation specification.

**Must be settled before migrations:** (a) public_id format/generation/uniqueness and UUID generation; (b) actor bootstrap/identity and establishment/party/site ownership boundaries; (c) physical schema/table reuse/naming, indexes/FKs, deletion/history/retention and tenant/access policies; (d) exact decimal precision/currency/rounding and source amount rules; (e) all vocabulary bindings/values and approved assertion/transition conditions; (f) exact revision/intent identity, replay keys and application/refund concurrency rules; (g) deeper atomic specialty fields and foundation/financial subsystems outside this ERD. These are explicit design gates, not user approvals sought by this document.

**Boundary:** names/types/requiredness/relationships above are now proposed, unlike the earlier purpose-only inventories. They are not approved source fields or generated migrations. No database, Supabase project, Drizzle/ORM code, UI, hosting or live action is touched. Customer/product target remains open, staff feedback later, all37AI hypotheses U.
