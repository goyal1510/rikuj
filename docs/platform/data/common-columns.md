# Common columns

Status: selected common-column contract, finalised in P1.4 on 30 November 2026. Originally imported as a logical proposal and now refined under the authorised foundation work. The structural columns, server UUID helper and native common guards now have local implementation proof; see the [runtime checkpoint](audit-write-contract.md#runtime-checkpoint-1-december-2026). Positive access and first-actor commissioning remain pending. Use the [implementation checklist](../../product/implementation-checklist.md) for actual delivery state.

<a id="common-columns-inherited-by-every-record"></a>

### Common columns inherited by every record

These six fields are required for every application-owned entity and association, including technical metadata records. This does not alter Supabase-managed Auth/Storage/catalogue tables. An unknown clinical/source author never justifies a fake audit user: creation/import is attributable to the real current human or service actor. Physical constraints and runtime proof are implemented later from these contracts.

| Field name | Logical type / relationship | Required | Meaning | Condition / validation |
| --- | --- | --- | --- | --- |
| `id` | `UUID` | **R** | Immutable internal identity of this record. | Server-generated UUIDv7 through the selected [generator contract](uuid-generation-contract.md); unique/PK enforced. FK relationships use this, not public_id. |
| `created_at` | `Instant` → `timestamptz` | **R** | Database-stamped creation statement instant. | Immutable, microsecond precision/UTC transport; not source, clinical event or commit time. |
| `created_by` | `UUID` → [actor.id](../access/dictionary.md#foundation-record-actor) | **R** | Actual verified human/service writer at creation. | Database guard derives current trusted writer; immutable. First real actor uses only the explicit [bootstrap self-reference](../access/initial-bootstrap-contract.md). |
| `updated_at` | `Instant` → `timestamptz` | **R** | Database-stamped effective last mutation instant. | Initially equals created_at; non-decreasing on actual updates, unchanged on no-op/replay; not an optimistic version token. |
| `updated_by` | `UUID` → [actor.id](../access/dictionary.md#foundation-record-actor) | **R** | Actual verified writer of the last stored change. | Initially equals created_by; guard stamps actual updates. Worker actor and initiating person remain separately attributable. |
| `public_id` | `Text` | **R** | Nonempty externally usable reference for this record. | Finalised readable `{issuer-code}-{record-kind}-{minimum-eight-digit-sequence}` contract; see [public identifiers](public-identifiers.md). Immutable, no annual reset; not an anatomical/external source code or authority token. Shared allocation and native checks have bounded local proof; actual namespace commissioning and business commands remain pending. |

## Current public-ID refinement

The [public-ID contract](public-identifiers.md) supplies the selected format, namespace, padding/growth, retry and numbering bootstrap behaviour. No extra universal business-ID column is required. The [UUID generation](uuid-generation-contract.md), [audit write](audit-write-contract.md) and [initial administrator](../access/initial-bootstrap-contract.md) contracts now complete P1.4's selected design. Exact schema/constraint/trigger/grant DDL, package pinning and executable checks remain P1.5/P1.9/P3; no SQL was changed.
