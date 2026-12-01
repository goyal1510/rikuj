# Logical types

> Imported research and proposed design, organised on 30 November 2026. Original observation dates, source limits and unresolved choices remain applicable. Historical next-step instructions below are context, not the active work queue; use the [implementation checklist](../../product/implementation-checklist.md). No implementation or regulatory certification is implied.

<a id="logical-type-definitions"></a>

### Logical type definitions

| Type | Proposed meaning and validation | Physical choice still open |
| --- | --- | --- |
| `UUID` | Internal record/reference identity; a reference must resolve to its stated record kind/boundary | UUID version, generator, scope/security/uniqueness and physical FK strategy |
| `Text` | Unicode source/candidate value; R text is nonempty meaningful content, not fabricated certainty | Length limits, collation and search/indexes; no arbitrary varchar limit here |
| `Code<family>` | Text validated against that specific named vocabulary, with original external coding separately preserved | Database-backed value catalogues/bindings and versioning; not a hardcoded global workflow enum |
| `Boolean` | True/false only when explicitly recorded; absent/unknown is null | Physical boolean and application nullable handling |
| `Integer` | Whole-number count/sequence with its source meaning; no silent fractional rounding | Numeric width/range and context-specific constraints |
| `Decimal` | Exact decimal value; no binary floating-point money. Quantity/price/scale meaning comes from companion fields | Precision/scale/rounding policy appropriate to the source; no global fixed monetary precision chosen |
| `Instant` | Actual timezone-aware instant, consistently represented in UTC; retain original zone/context when relevant | Timestamp-with-timezone mapping and trusted write mechanism |
| `Date` | Source civil calendar date without a time or invented midnight | Physical date mapping; no automatic local↔UTC conversion |
| `IanaZone` | Valid recorded zone name, such as Asia/Kolkata, where actually known | Validation/source catalogue; do not infer a patient's zone from operator location |
| `CurrencyCode` | Source currency's recognised three-letter code; required when a monetary amount is known | Currency catalogue/scale and any separately supported FX model |

`Code<family>` families are per-purpose vocabulary bindings. Suggested value names in field rules are draft values used to express conditional semantics, not deployed UI/status options or permission policy. Before migrations the family definitions must resolve, including an honest unknown/unverified option where permitted; unknown must not satisfy a confirmed milestone. External clinical terminology uses separate code/system/version fields and is not silently mapped to local values.
