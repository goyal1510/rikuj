# Common-column writes and audit attribution

Status: selected P1.4 contract, 30 November 2026. The technical guard/helper is now implemented and locally tested on 1 December 2026; see the runtime checkpoint below. Real administrator bootstrap, Auth verification, positive permissions and domain guard activation remain open. The [six-column dictionary](common-columns.md) is the canonical field list; this document defines how writes must enforce it.

## Selected enforcement

Keep business operations in protected domain commands and use a small **database-enforced technical row guard** for common-column stamping/immutability. The same guard applies to application-owned tables, including association and technical metadata records, when those physical tables are created. It is not a clinical/financial workflow engine.

Normal writes run through a restricted server transaction, not direct browser/Data API table mutation or an owner/bypass-RLS connection. The verified human/service actor and exact operation context are established server-side for that transaction. The guard rejects missing/invalid context, stamps audit values and protects identity/creation fields. Application-side payload allowlists are also required.

Use a schema-qualified invoker-security trigger/function in a non-exposed technical namespace, with constrained object references, explicit grants and no dynamic SQL from request values. No `SECURITY DEFINER`, disabled-trigger maintenance shortcut or owner connection is required for ordinary work. This is a deliberate Rikuj technical choice; a reference repository's no-trigger rule is not imported. Exact schema names, role/claim transport, function/trigger DDL, RLS and transaction-context SQL are P1.5/P1.6 design work, then tested in P3.

[PostgreSQL trigger documentation](https://www.postgresql.org/docs/18/plpgsql-trigger.html) supplies the database mechanism. Drizzle's [runtime update hooks](https://orm.drizzle.team/docs/column-types/pg) do not become database enforcement through Drizzle Kit; a non-Drizzle write must not evade this contract. Migrations must represent the reviewed guard explicitly alongside maintained Drizzle schema ownership.

## Insert and update behaviour

On insert, the guard takes the current verified writer and one database statement timestamp. It sets `created_at = updated_at` and `created_by = updated_by`. The server-generated UUID and allocator-generated public ID must already be present and valid. Reject unknown actor/context rather than use a zero UUID, null actor or implicit administrator. Source/clinical timestamps and authors stay in their own fields.

On update, preserve `id`, `public_id`, `created_at` and `created_by`; attempted changes fail. For an actual permitted row change, set `updated_by` to the current writer and advance `updated_at` to the later of the database statement timestamp and the previous `updated_at`. Timestamps are non-decreasing, not unique change/version tokens. A clock regression is an operational anomaly to surface, not permission to alter the clinical event date or backdate creation.

An idempotent replay/no-op does not pretend the row changed: preserve `updated_at/by` if no actual stored business/control value changes. The command still checks access. Do not issue bookkeeping-only updates merely to record a read. Request/operation audit can separately record an attempted/no-op action where required.

Ordinary input cannot set audit values. The guard stamps the authoritative actor/time rather than accepting supplied update stamps; API field allowlists reject such fields before SQL. Creation/identity fields cannot be rewritten through a generic update. Append-only/signed domain records retain their additional domain rules; a technical guard does not make their contents editable.

Use database `timestamptz` at microsecond precision for audit instants, with UTC session/response conventions and exact string-capable transport. PostgreSQL distinguishes statement, transaction and current-clock time in its [date/time documentation](https://www.postgresql.org/docs/18/functions-datetime.html#FUNCTIONS-DATETIME-CURRENT). The selected statement-time stamp is neither commit time nor service time. Clinical date-only and uncertain time contracts remain P1.8, not midnight UTC conversions.

## Who is the writer?

| Write situation | Common-column actor | Separately preserved context |
| --- | --- | --- |
| Signed-in person performs a synchronous command | Verified local human actor executing that command | Actual clinical performer, source author, approver and patient/subject can differ |
| Background worker executes queued work | Actual scoped service actor | Initiating human/request, delegated purpose and operation/effect link |
| Person records outside history/documents | Current actual recording actor | Original author/event/issuer and uncertainty; never a fake historic Auth user |
| Approved maintenance or reference-data seed | Actual commissioned maintenance service/human actor | Target, reason, authorised scope and operation evidence; DDL alone is not patient-data authorship |
| First actor row | Same real initial actor, under the bounded bootstrap exception | Verified external identity and commissioning basis; no runtime self-grant |

The API server credential is transport, not automatically the writer. A job must not impersonate a human just because that human originally requested it. A human user's request must not be stamped as an unrestricted generic service merely because the server uses a database connection.

`created_by` and `updated_by` reference local actors, not Supabase Auth subjects or source clinicians. Restrict/disable an actor when access ends; do not cascade-delete their referenced audit identity. Minimal identity/tombstone and applicable privacy/retention handling remain explicit policy work; this is not an indefinite retention mandate for every personal attribute.

## Transaction context and pooling

1. Verify identity and current local actor binding before opening the protected write; load actual current authority and resource context.
2. Open a transaction on the approved restricted connection and set its actor/action/operation context using the trusted server adapter. Raw context strings, headers and client body values are not authenticated evidence.
3. Resolve/apply the required action/scope/field/version conditions and execute bounded prepared domain operations. Guard checks supplement, never replace, row/field authorisation.
4. Commit the intended data, sequence result and appropriate operation/action evidence atomically where local. Do not make remote effects appear atomic with PostgreSQL.
5. Context is transaction-local and cannot leak when a pooled connection is reused. A subsequent transaction without fresh verified context must fail, including after rollback/error.

A custom transaction setting is not secure by itself: unrestricted SQL access under the same connection role could spoof it. Therefore clients/jobs never receive SQL credentials, arbitrary SQL execution or context-setting endpoints. P1.5/P1.6 must prove the restricted entry/role/policy boundary and reset behaviour before deployment; merely adding a context variable does not satisfy this contract.

## Audit history versus six metadata fields

The six fields identify the current row and first/last writer/time. They do not reconstruct changes or replace signed document versions, corrections, clinical authorship, approval decisions, posting reversals or disclosure evidence. Use their existing domain histories and the [action audit record](../access/dictionary.md#foundation-record-action-audit-event) where appropriate. The technical stamping guard does not recursively create another audit event for each audit row; commands own meaningful action evidence.

## Required implementation proof

| ID | Case | Expected result; documentary only |
| --- | --- | --- |
| AUD-01 | New application/entity/link row | Six non-null fields; creation/update stamps initially match; UUID/public ID valid |
| AUD-02 | Another permitted actor changes a record | Creation fields preserved; last-writer fields reflect actual change |
| AUD-03 | Caller supplies creation/last-writer/approved identity | Rejected by command; guard cannot trust supplied audit stamps |
| AUD-04 | Missing/disabled/unbound writer or missing transaction context | Ordinary protected write fails; no null/zero/default administrator |
| AUD-05 | Attempt to change UUID/public ID/creation attribution | Fails without partial mutation |
| AUD-06 | No-op/idempotent replay | No fabricated last-update change or duplicate effect |
| AUD-07 | Worker acts on a prior human request | Service is actual writer; initiating human retained separately |
| AUD-08 | Outside source author/time unknown | Source uncertainty retained; actual current writer still known |
| AUD-09 | Database clock moves backwards | Update stamp non-decreasing; anomaly exposed, no clinical/source rewrite |
| AUD-10 | Pooled connection reused after commit/rollback | New transaction requires new trusted context; no actor A leaking into B |
| AUD-11 | Non-Drizzle write through an approved maintenance path | Same guard and attributable writer; no ORM-only bypass |
| AUD-12 | Append-only history and actor deactivation | Existing evidence preserved; no cascade deletion or automatic edit power |

[Canonical common columns](common-columns.md) · [Bootstrap contract](../access/initial-bootstrap-contract.md) · [Access enforcement](../access/initial-enforcement-contract.md)

<a id="runtime-checkpoint-1-december-2026"></a>

## Runtime checkpoint — 1 December 2026

The shared server-only database package owns `@rikuj/database/identifiers` and `@rikuj/database/writes`. `newRecordUuid()` calls the pinned `uuid@14.0.3` v7 generator without caller options. `withWriteContext` establishes transaction-local attribution and verifies an existing active actor against the published `actor_state` code family. This is a technical transport, **not authentication or authorisation**: only a trusted server command may call it after current identity, capability, scope and field checks. No API accepts arbitrary SQL, actor IDs or context setters. Application grants remain disabled.

Every one of the 438 application tables now has four native triggers: before-row common audit/identity guard, before-statement truncate denial, deferred public-identity guard, and deferred operation-context guard. There are 1,752 trigger attachments and six invoker-security functions with constrained search paths. No SECURITY DEFINER function or positive policy was added. Missing/inactive writers, missing/mismatched operation, creation/identity/revision rewrites, unallocated/cross-issuer references and delete/truncate fail. Real changes stamp the database statement time and current actor and advance row_version; no-ops preserve last-change fields. Clock regression retains the prior update time and emits a non-PHI warning.

The operation check is deferred deliberately: creating an operation also needs public numbers, counter updates and its reference root. Those records are created atomically and a real matching operation must exist at commit. No placeholder operation or permanently missing operation is accepted. The first logical-operation insert may establish its own exact principal/action/scope; a completed operation cannot be used for later mutations. Current field/capability enforcement and root/owner domain guards remain separate pending work.

`executeIdempotentWrite` locks the namespace/actor/command/key domain, compares the validated owning command's exact input digest/revision/scope, creates operation/root once, executes the local effect and stores the result before commit. A committed matching retry returns that result without running the callback. Changed input conflicts; failure rolls back effect, operation and ordinary counters together. This primitive does not canonicalise arbitrary clinical input, authorise an action, coordinate remote side effects or permit network work under counter locks. Domain command adapters still need their specific implementations.

[Common-guard proof](../../architecture/database/platform/common-guards-verification.json) records 30 bounded local cases, including eight independent connections and a concurrent duplicate-key race producing one effect. [Replay proof](../../architecture/database/platform/local-structure-verification.json) binds the exact migration hashes and separate structural/native-mechanism fingerprints. Tests use a newly created disposable DB with an explicit pre-guard synthetic metadata fixture, never a production bootstrap bypass. Native constraint/RLS probes run before common-guard installation in that staged replay, followed by complete native mechanisms and common tests. The original local database and hosted data are preserved.

The retained semantic-rule count includes repeated mixed requirements and partial common coverage. It is not an assertion that all 3,705 declarations or all domain protections are implemented. First-actor provisioning is still closed: these guards require an existing attributable actor until the separately verified commissioning procedure is built.
