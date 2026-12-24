# Command/API and public type contract

Status: selected P1.6 design, 30 November 2026. No implemented endpoint, client SDK or OpenAPI artifact. [Execution index](README.md) · [Transaction contract](transaction-contract.md) · [Domain catalogue](catalogue.md).

## Transport and ownership

Select versioned REST/JSON route handlers under `/api/v1`, with domain-owned queries/commands behind framework-neutral ports. First-party server components invoke the same query boundary directly; they do not fetch their own HTTP endpoint and duplicate policy work. Browser mutations use the registered route handler. No parallel business implementation in server actions; a future thin action adapter must invoke the same command and satisfy equivalent CSRF/authority/retry contracts.

Each endpoint names one action. POST actions use `/api/v1/<domain>/<resource>/{public_id}/actions/<verb>` or an explicit collection action; read/search are POST `/search` where filters may contain sensitive particulars, or GET detail/reference endpoints with no sensitive search text in URL. There is no `/api/:table` CRUD gateway or arbitrary `/execute` payload. Worker, provider callback and commissioning operations have separate authenticated internal/provider channels, not browser routes. Their transport is explicit in the registry. No browser request invokes a migration/admin/seed command.

Routes parse/verify transport and pass a trusted context plus exact input to the owning command. Domain packages own invariants, projection, state and cross-domain effects; transaction adapters own SQL/pooling; provider adapters own external shapes. Frontend/schema types are not authorisation. Future OpenAPI 3.1/JSON Schema is generated from public DTO schemas and operation metadata, not from database tables or privileged provider responses.

## Public references and field vocabulary

- Application record references are branded public-ID strings under the [selected issuer/kind contract](../../platform/data/public-identifiers.md). Resolve them through the static typed owner under current authority. Never infer business/site access by parsing the prefix, and never return internal application UUIDs in routes/DTOs/errors. Managed Auth SDK/session identifiers are provider protocol facts, not renamed application business IDs.
- Wire properties use the canonical snake_case field names for selected domain inputs. Reference fields replace internal `*_id` with explicit `*_ref` in the DTO; they map to a concrete checked FK server-side. An external source number remains `source_*` with issuer; it is not silently coerced to a local public ID.
- Six common columns are server-owned. Create/update input cannot contain `id`, `public_id`, `created_at/by`, `updated_at/by`, `data_space_id`, numbering, `row_version`, a SQL field expression or actor/grant/decision derived from the requester's claim. Expected version is separate precondition material, never a requested new row version. Signing/care source dates, outside decision fields and actual payer outcomes may be submitted only under their specific input contract, not by setting a generic status.
- Maintain one generated **public field registry** from selected DTO definitions. Example design: `PatientFields.recordedName` identifies wire `recorded_name`; `PatientFields.dateOfBirth` identifies `date_of_birth`. Do not invent a `first_name` column or split a recorded full name without source support. Reusable name/contact/date controls consume the field descriptor where that exact meaning fits. Public field names, form labels and paths are not capabilities.
- Persistence field metadata remains server-only. `Fields.*`, `Commands.*`, `Capabilities.*`, `Pages.*` and route builders are separate typed namespaces. Domain-generated projections export only permitted public field descriptors, not every column of 438 tables. Registered filter/sort keys map to static safe expressions; a client string never becomes SQL.
- Root/child payloads are explicit: `{attributes, relationships}` where an operation allows both; public reference inputs carry exact target kinds. Arrays are bounded to 200 items unless a smaller domain rule applies. Bulk external intake is a job/source workflow with control totals, not an unbounded form mutation.

## Common success envelope

Conceptual JSON only; properties do not imply code exists:

```json
{
  "data": { "public_id": "RVP-PAT-00000001", "recorded_name": "Asha Rao" },
  "meta": {
    "request_id": "opaque-correlation",
    "context_revision": "opaque-context-revision",
    "projection_key": "patient.registration.summary.v1",
    "as_of": "2026-11-30T04:30:00.000000Z"
  }
}
```

Mutation success adds an authorised `operation_ref` and affected public references/ETags, not raw ORM rows. A create normally returns 201 and a registered relative Location; synchronous completed action 200; durable accepted external/job action 202 with a scoped operation-status reference. Accepted is not remotely delivered, medically completed, paid or released. 204 is used only for an action whose contract deliberately has no content; replay returns its stable semantic outcome with current minimal projection.

Detail responses return an opaque **strong ETag** for exact material plus permitted projection/context; no weak date-only freshness tag for concurrency. Read caches are private/no-store for protected facts. Changed projection/context/authority yields a different validator or a denied response. DTO omissions mean not projected, not null; null means a permitted known field is unknown/not supplied. Do not return lists of hidden field names or replace unknown facts with zero/empty clinical conclusions.

## Context, authentication and CSRF

Actual actor/session comes from verified server authentication, never an input actor/user/role. A context selector supplies only an opaque session/audience-bound context token and selected permitted public scopes; the server resolves current business/facility/site/representation/agreement facts every request. Token expiry is at most 15 minutes and is not a grant. Same phone, owner label, email domain, user-editable Auth metadata or a browser role switch grants no power.

Choose server-managed Supabase SSR sessions for the initial staff client: host-only secure HTTP-only cookies, SameSite=Lax, explicit localhost-only secure-cookie exception in local HTTP, no broad cross-app cookie domain. Do not introduce a browser Auth client that needs JavaScript-readable cookies while claiming they are HTTP-only. Auth refresh runs at the server request boundary before response headers; the domain receives a verified actor, not Next cookies. PKCE/OAuth return state and nonce are checked; return paths must match registered relative destinations, not arbitrary URLs or encoded protocol-relative paths. No public signup-to-admin or fake bootstrap identity.

JWT signature/issuer/audience/expiry verification is followed by current actor/binding/session checks. `getClaims()` signature verification alone does not prove current grants or immediate logout; `getUser()` is not represented as universal session-revocation proof. A narrow session-status port must verify the actual session identity, user association and current validity from supported provider facts. Its implementation may require a separately reviewed read-only verifier access to specific managed session columns; no Auth writes or password/secret reads and no bypass app DB role. Verify actual provider/schema support locally before enabling protected operations; fail closed if freshness cannot be established. Permission/actor facts remain database-backed and live.

Every cookie-authenticated mutation checks exact trusted Origin and a session-bound CSRF token, content type and body bound before invoking the domain. Reverse-proxy headers are trusted only from explicitly configured proxy hops. Authentication callbacks and validated provider webhooks use their separate protocol checks, not a blanket CSRF exemption for business mutations. No medical/financial mutation on GET. Credentials, tokens, search particulars and document URLs are not logged.

## Cross-application and native clients

The [SSO contract](sso-and-client-sessions.md) extends login ownership with central identity entry and app-local sessions when multiple clients are enabled. The initial host-only staff session above remains the first-client design; no parent-domain credential cookie is selected. Registered protocol client identity, provider token validation and current authority are independent checks. Future native bearer transport uses the same audience-appropriate operations, not a second mobile business API; client/callback/session/logout persistence and provider capability proof remain required before activation.

## Queries, tables and dashboards

Common search input: a registered query key; typed filters (maximum 20 predicates, 100 values per `in`, scalar text maximum 256 characters); allowed projection key; ordered sort keys (maximum 3 plus server tie-breaker); bounded page size 1..200 (default 50); opaque cursor; optional group key (maximum 2 registered dimensions). A smaller query-specific limit wins. Server validates allowed operands and scope before reading/counting. A hidden field cannot be used as an unrestricted existence filter.

Use cursor/keyset pagination with explicit null ordering and unique public-row tie-breaker mapped to internal ID server-side. A cursor is authenticated/encrypted, binds query/filter/sort/projection/context revisions and a 15-minute expiry; no raw UUID/PHI tuple is readable by the browser. Reusing it in another scope/filter yields `CURSOR_CONTEXT_CHANGED`, not stale rows. Mutable queue membership is a live view: rows can move between pages. Report/snapshot queries declare stable run/as-of watermarks rather than promising snapshot consistency from an ordinary cursor.

Page-number controls are presentation over a cursor trail. For arbitrary page jumps, use an explicitly bounded server offset contract (max 10,000 skipped rows) or a snapshot/export job; do not disguise unrestricted OFFSET as scalable keyset pagination. `has_next`, returned count, requested page size and cursor are always explicit. Exact total count is optional/explicitly requested, separately scoped and labelled `exact`, `estimated` or `unavailable`; never an unfiltered count or an unlabeled estimate. If page+count must be consistent, obtain them in one read-only repeatable-read transaction and label as-of; otherwise return separately labelled timestamps.

TanStack manual filtering/sorting/grouping/pagination mirrors these server contracts. Client sort of one fetched page is not global queue sort. Cross-page row selection uses a server-validated snapshot/filter selection plus explicit exclusions and current per-item permission at execution; no browser list of guessed references. Sensitive batch actions revalidate each item or deliberately fail the atomic command, with contract-defined partial outcomes. Financial multi-item posting is atomic, not best-effort by default.

Dashboard totals, facets and drill-down share the same source definition, scoped population, currency/unit, window and freshness. Group rows are permitted aggregates, not extra unrestricted patients. Export is a separate job/disclosure action, not `page_size=all`. User/page settings are bounded preferences; visible columns cannot widen server projection or backend action scope.

## Errors and compatibility

Select RFC 9457 `application/problem+json`, with stable code and safe extension members: `request_id`, permitted field errors, `retryable`, optional `operation_ref`, retry-after and a remediation key. Never echo raw input/SQL/constraint names, internal UUIDs, secret/storage paths, hidden record identity or stack trace. Problem type paths are stable documentation identifiers, not arbitrary external help links.

| HTTP | Stable code family | Meaning / client action |
| --- | --- | --- |
| 400 | `MALFORMED_REQUEST`, `UNSUPPORTED_QUERY`, `CURSOR_CONTEXT_CHANGED` | Correct shape/registered keys or restart scoped query. |
| 401 | `AUTH_REQUIRED`, `SESSION_NOT_CURRENT` | Reauthenticate; clear sensitive cached state. |
| 403 | `ACTION_FORBIDDEN`, `CONTEXT_NOT_PERMITTED` | Known action/collection is unavailable; no fallback broad query. |
| 404 | `RESOURCE_NOT_FOUND` | Missing or not disclosable resource; do not reveal which. |
| 409 | `STATE_CONFLICT`, `IDEMPOTENCY_MISMATCH`, `BLOCKED`, `PAYLOAD_IDENTITY_CONFLICT` | Reload permitted state or resolve named permitted blocker; never automatically force/repost. |
| 412 | `REVISION_CHANGED` | If-Match/expected material no longer current; refetch and review. |
| 413 / 415 | `PAYLOAD_TOO_LARGE`, `MEDIA_NOT_ALLOWED` | Choose an allowed bounded file/body; do not retry unchanged. |
| 422 | `VALIDATION_FAILED`, `SOURCE_CONTEXT_INCOMPLETE` | Show permitted field/context error; unknown is not repaired by invented data. |
| 428 | `PRECONDITION_REQUIRED` | Supply required ETag/expected revisions/idempotency precondition. |
| 429 | `RATE_LIMITED` | Respect Retry-After and actor/context-specific budget. |
| 503 | `DEPENDENCY_UNAVAILABLE`, `RECONCILIATION_REQUIRED` | Preserve operation identity; check status, retry only when explicitly safe. |
| 500 | `INTERNAL_ERROR` | Safe correlation only; no stack/SQL/PHI disclosure. |

An operation already accepted/running normally returns 202 with the same scoped operation identity. A provider timeout after possible acceptance is an **uncertain** operation, not automatic new submission or failed financial effect. Missing/no-match patient search and forbidden detail share the intended disclosure policy; a validation error cannot enumerate a hidden patient/payer/employee.

Additive optional DTO fields may remain v1; changed meaning/type, required input, default scope, authority or money semantics needs an explicit contract revision and rollout/old-client handling. Do not silently reuse an action key for a different effect. Public versioning does not allow old clients to bypass current authority, revocation or safety guards.

## Sources and limits

[Next route handlers](https://nextjs.org/docs/app/api-reference/file-conventions/route) inform the adapter boundary; [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) supplies the problem-detail envelope; [TanStack pagination](https://tanstack.com/table/v8/docs/guide/pagination) informs manual server paging. The numeric limits, field projections, context/cursor lifetime and transaction protocol are selected Rikuj design decisions, not claims that a library supplies healthcare policy or that an endpoint has been tested.

## Per-mode input restriction

The registry fixes each primary/part field profile and each draft action's `mode_denied_fields`. Source capture may record actually reported occurrence/issue timing with `source_context`; it cannot fabricate a local workflow transition or verified provider identity. Entered/audit time is always server derived. A draft cannot set issued/prescribed/approved/executed/released/verified/delivered milestones. Upload expiry/policy/progress and direct `storage_object_id` are not public source-edit fields; a separate checked file-link command owns that association. Every supplied part has its own current field/action/parent/context check; a parent form is not authority to write all related records.

## Related summaries and work presets

Queue DTOs may include an explicitly registered, separately permitted `patient_summary` (public reference and actual linked recorded name) when that association exists. Source-only records retain source description, not an invented local patient. Load permitted summaries in a bounded batch/static join, not N+1 calls or full-chart hydration. Aggregate detail sections have named projections, limits and their own current field/relationship checks; an include/section key never authorises arbitrary graph traversal. My Work binds the actual signed-in actor server-side; team backlog/unassigned presets require their own allocation scope, not a caller-supplied actor ID. Operational status output excludes input digests/idempotency secrets/storage paths/lease tokens.

## Large aggregate boundary

The 200-item bound is a request/interactive workload limit, not a permanent maximum number of bill, order, plan or claim lines. Larger aggregates use multiple bounded expected-version draft append commands or an accepted controlled job, then seal the complete exact child set/source totals where available. Never truncate, silently drop lines or issue a partial aggregate merely to fit a page/request limit. Cross-independent-record batches have explicit per-item versus atomic semantics; financial issuance/posting does not become best-effort by default.

## Manual first-flow projections and transports

The [manual contract](manual-flow-contract.md) owns exact nested views, bounded searches, note-version reads and own-session Auth/context transports. Use its query-shape bindings with the registry; do not substitute generic table projections or treat child restrictions as inherited access.

## Opaque Applied-View Refinement — DEC-026

The [server-view contract](server-view-contract.md) refines web URL persistence without replacing this domain/query boundary. Web table routes use an opaque view reference; sensitive search remains in protected bodies/server state. Cursor/keyset limits, current authorisation, domain-owned reads and public DTO boundaries remain. New state/share endpoint shapes are proposed adapters requiring catalogue/specification review before implementation, not additional deployed routes.
