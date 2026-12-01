# Internal UUID generation contract

Status: selected P1.4 design, 30 November 2026. The pinned uuid 14.0.3 helper is now installed and tested through the server-only shared boundary; see [runtime proof](audit-write-contract.md#runtime-checkpoint-1-december-2026). This completes the generator choice; compatibility/version pinning and executable proof remain P1.9/P2/P3.

## Selected path

Generate application-owned entity/association `id` values as **UUIDv7 in the trusted server write path**, using the maintained `uuid` package's `v7()` implementation behind one server-only identifier boundary. Call the normal generator without caller-provided timestamp, random bytes, RNG or sequence options. Pin a compatible reviewed package version in P1.9 and lock it during setup; do not install a floating latest version from this document.

This is the single initial generator path for application commands, jobs and trusted provisioning tools. All writers use it explicitly; no second UUIDv4/default-random fallback is allowed. The database column is PostgreSQL `uuid`, required and unique/primary-key constrained, with an enforceable version/variant contract selected in P1.5. A missing ID in an ordinary direct insert fails rather than invoking another generator. A Drizzle runtime default alone is not the enforcement boundary.

This changes the earlier preference for a native database generator: the generator decision originally preceded runtime engine verification (both current local/hosted engines are now verified as PostgreSQL 17.12), and using one maintained server generator removes a version-specific dependency and avoids copying custom SQL. The output remains UUIDv7, matching the intended identifier family in the [reference review](uuid-generation-review.md). Native PostgreSQL `uuidv7()` is an alternative for a future deliberate generator migration, not an automatic environment-dependent switch.

The [maintainer documentation](https://github.com/uuidjs/uuid#uuidv7options-buffer-offset) documents the v7 API and distinguishes the no-options path's internal-state behaviour. Neither that state nor a timestamp-leading layout promises globally strict ordering across processes, clock changes or commits. UUID time bits are not the clinical event, source date or audit timestamp. No load/collision test was run by this documentation task.

## Trust, retries and reference handling

- A client create payload cannot supply `id`, `public_id` or generator options. Protected commands derive these values. Pre-generating related IDs in a server command is allowed for atomic inserts and the first-actor self-reference; only committed intended records are exposed.
- Existing-record identifiers in an update/reference are lookup inputs, not permission. Resolve the exact kind, current scope and allowed version before mutation.
- Same-operation retries resolve the stored intended result as specified by the [public-ID contract](public-identifiers.md). A freshly generated UUID is never the duplicate-detection mechanism. If a primary-key collision occurs, roll back and use a bounded internal retry only after proving no conflicting business effect was committed; never rewrite an existing row by UUID conflict.
- Internal `id` and `public_id` are immutable. A new immutable version/link has its own ID; mutable-record updates do not generate another ID. Joins/FKs use UUIDs; UI/API projections ordinarily use the readable public ID.
- Auth subject values and source-system identifiers are retained as issued, even if they are UUIDv4, text or another format. They are not local application primary IDs and must not be converted into UUIDv7 by changing their bits. A trusted whole-system restore preserves existing Rikuj IDs with validated provenance instead of reminting references.
- The helper cannot import Next.js request/cookie code or accept untrusted environment-wide actor/scope state. Its actual package/export placement is resolved in the P1.9 package graph; database writes and public sequence allocation remain separate responsibilities.

## Required implementation proof

| ID | Case | Required outcome; no runtime claim yet |
| --- | --- | --- |
| UUID-01 | Generate/validate a representative sample | Valid RFC v7/variant, non-nil, unique sample; this is not proof of zero possible collisions |
| UUID-02 | Same-millisecond parallel callers and separate processes | No observed duplicates under the agreed load; no assumption of shared process state or global total order |
| UUID-03 | Clock/time-source changes | Document actual library behaviour; event/audit ordering does not rely on IDs |
| UUID-04 | Browser supplies UUID or generator options | Create input rejected; protected server owns generation |
| UUID-05 | SQL insert omits `id` or supplies wrong-format local ID | Constraint/input enforcement fails; no hidden v4 default |
| UUID-06 | Same operation is retried | Same intended committed row/public ID, without another registration/effect |
| UUID-07 | Auth/source reference is UUIDv4 or text | Preserve original binding/reference; only local entity ID uses the selected v7 path |
| UUID-08 | Update/restore/immutable version | Update preserves identity; verified restore retains references; new version gets its own ID |

[Six common columns](common-columns.md) · [Audit writes](audit-write-contract.md) · [Bootstrap](../access/initial-bootstrap-contract.md) · [Checklist](../../product/implementation-checklist.md)
