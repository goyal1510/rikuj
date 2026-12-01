# UUIDv7 generation reference review

Status: read-only reference inspection and Rikuj recommendation, 30 November 2026. Jayant asked to check the UUIDv7 approach in `jayantgoyal`. This earlier inspection alone did not complete P1.4. The later [selected generator contract](uuid-generation-contract.md) now resolves the choice without applying code/migrations.

## Observed implementation

The shared Drizzle helper is `uuidV7Default` in the reference repository's `packages/integrations/database/src/schema/expressions.ts`, lines 3–6. Application tables such as `schema/studio/finance_accounts.ts` use `uuid("id").notNull().default(uuidV7Default)`.

It is a SQL default expression evaluated by PostgreSQL, not a client-side UUIDv7 library or a stored UUID helper function. Source inspection shows:

- `clock_timestamp()` supplies the current clock value, converted to an epoch-millisecond integer and encoded as the leading 12 hexadecimal digits.
- A literal `7` supplies the version nibble.
- Selected random hexadecimal characters come from two calls to `gen_random_uuid()`; the suffix retains a UUID variant nibble.
- The resulting 32 hexadecimal characters are cast to PostgreSQL `uuid`.

The `bigint` cast in the timestamp expression should be reviewed for its rounding behaviour if this exact implementation is considered. There is no explicit per-millisecond counter or clock-rollback handling in this expression. Timestamp-leading IDs are not proof of strict generation, commit or clinical-event order.

This pattern is used for several application-owned primary IDs, not every identifier. For example, the reference `iam/profiles.ts` uses `user_id` as an external Auth reference without this default. Preserve identity-provider/external identifiers as issued; do not regenerate them as Rikuj UUIDv7 IDs.

Inspection is of the local working tree, which has pre-existing unrelated changes. No file in the reference repository was changed. Expression-file SHA-256 at inspection: `e91bce49efdab4e5fab00117dc74701742164fd7d62f917a42726c82b7fed189`.

## What its existing check proves

The reference `scripts/database/verify-native-constraints.ts` selects the SQL expression and checks the returned string for UUID version 7 and the expected variant pattern. We read this check; **we did not run it**, because it uses a database connection.

That regex does not certify timestamp correctness, collision behaviour under load, same-millisecond ordering, clock rollback, privilege behaviour or every table's deployed default. This task does not claim runtime verification of the custom expression or of the reference deployment.

## Reference recommendation and subsequent selection

The original review recommended UUIDv7 and compared native PostgreSQL `uuidv7()` against a reviewed fallback. PostgreSQL 18 documents the native function in its [UUID reference](https://www.postgresql.org/docs/18/functions-uuid.html), but Rikuj's actual server version/function availability has not been checked.

The later [P1.4 generator contract](uuid-generation-contract.md) selects the maintained server-side `uuid` package's `v7()` as the single initial writer path. This intentionally supersedes the conditional native-generator preference: no custom SQL is copied, no engine support is assumed, and environments do not silently switch generators. Exact package pinning and executable tests are still pending.

The [public-ID contract](public-identifiers.md) remains separate. UUID/public ID possession does not grant access, and UUID time bits are not `created_at` or service time. The [UUIDv7 specification](https://www.rfc-editor.org/rfc/rfc9562.html#section-5.7) does not make every implementation strictly monotonic.

## Remaining generation acceptance checks

1. Verify the selected server package/runtime compatibility and actual database constraint/privilege path during setup. Database version remains relevant for physical DDL, not a prerequisite for choosing the now-selected server generator.
2. Check version/variant, timestamp interpretation and representation, sample uniqueness, same-millisecond concurrency and clock-behaviour assumptions. Sample tests are evidence, not a mathematical collision guarantee.
3. Require the primary-key uniqueness constraint and explicit handling of an unexpected collision. Retry of the same business operation must reuse its operation/result identity; a new UUID is not an idempotency strategy.
4. Keep internal ID immutable, use correct typed/FK targets and leave external Auth/source IDs unchanged.
5. Implement the selected [public-ID behaviour](public-identifiers.md), [audit rules](audit-write-contract.md) and [bootstrap](../access/initial-bootstrap-contract.md) with their actual constraints/tests. P1.4 design is complete; runtime verification is not.

[Common columns](common-columns.md) · [Decision register](../../decisions/README.md) · [Implementation checklist](../../product/implementation-checklist.md)
