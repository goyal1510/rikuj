# Manual first-flow contract resolution

Status: **selected documentation contract, 1 December 2026**, under Jayant's instruction to resolve the first-flow gaps. Owner: Codex for typed API/data/access reconciliation; actual operating delegates and applicable completion policy remain configuration. **No runtime application, SQL, migration, hosted Auth change, user provisioning or live provider action.**

This resolves the nine manual-path design gaps G01–G08 and G10 identified by the [UI specification](../../applications/first-flow-ui-specification.md). G09 remains deferred and AI may stay disabled. “Resolved” means a concrete documentary owner, type and invariant is selected; actual install/session/provider/RLS/query-plan/concurrency/UI proof remains required. The [structured contract](manual-flow-contract.json) and [updated registry](registry.json) own the exact bindings. No physical tables or fields were added: the plan remains 438 tables across 28 owned schemas.

## Decisions and scope

| Gap | Selected contract | Runtime proof still required |
| --- | --- | --- |
| G01: login/context | First staff client uses server-managed password sign-in and supported configured TOTP, explicit recovery/factor/context transports, own-session protocol storage and current context verification | Actual provider configuration, live session verifier, password/reset/MFA, cookie rotation and callbacks; no Free-tier or cross-app SSO activation claim |
| G02: patient views/search | Typed registration view with separately restricted demographics, contacts, addresses and last-attendance summary; name/public-ID search and exact normalised contact search, no initial age-range search | Scope/field predicates before limit/count, bounded joins, contact masking/search permission and index/query-plan proof |
| G03: contact/address writes | New patient-targeted `c05.contact.record` and `c05.address.record`; identity domain retains one typed port, with distinct patient versus organisation semantic writers | Ownership, optional follow-on recovery, parent-version/subject guards and no mutation of another subject's shared contact source |
| G04: appointments | Explicit requests, availability and booking views; first local resource calendars are configured individual clinicians with one simultaneous reserved interval; confirm/change/cancel update effective booking, reservation and history consistently | Exact service/session/site/calendar links, interval/closure checks, lock order, competing bookings and cancellation/reschedule races |
| G05: attendance/queue | Attendance routes resolve attendance IDs; separate queue routes resolve queue-entry IDs. Enter/call/redirect create attributed events; queue configuration has its own setup action | Partial check-in recovery, duplicate-intent retries, current destination permission and no hidden configuration through reception |
| G06: clinical read composition | Explicit contact, participant, note and attestation shapes; exact-version note detail and bounded history. Waiting and Started work tabs use their own scoped queries | Correct latest/exact material, independently authorised child projections, no-note versus restricted/unavailable and bounded query counts |
| G07: options/transitions | Reviewed finite initial catalogue published later into existing reference tables; database supplies labels, chip tokens and order; command guards own allowed transitions | Actual version publication, family/type checks, stale/retired version handling and runtime transition tests |
| G08: authorship/signing | Actual actor/person/work/clinical scope resolves author and signer participation; signature targets exact saved note material, server time and digest; no generic approval object by default | Immutable signed body, version conflicts, real authority, replay-safe attestation and addendum linkage |
| G10: vocabulary | Explicit descriptive-duty to finite execution-capability crosswalk; runtime checks the exact command/query capability, not string aliases | Policy compilation, role subsets, current scope/field/relationship restrictions and denial through direct API/file paths |

## 1. Authentication and context

Use the first real staff app's host-only Secure/HttpOnly cookie boundary and server-only Auth adapter. Do not introduce a browser Auth SDK while claiming tokens are inaccessible to JavaScript. Login does not create a role, patient relationship, clinical privilege or company-support grant. There is no public signup-to-administrator fallback.

Current Supabase documentation describes session/access/refresh behaviour and TOTP challenge/verification. Its usual shared browser/server SSR pattern differs from Rikuj's selected server-only transport; the latter is a Rikuj design choice, not a copied SDK example. No provider setting or project feature was tested here. [Sessions](https://supabase.com/docs/guides/auth/sessions), [TOTP](https://supabase.com/docs/guides/auth/auth-mfa/totp), [SSR guidance](https://supabase.com/docs/guides/auth/server-side/advanced-guide).

The changelog was checked on 1 December. Dashboard-account recovery features are not assumed to be application-user recovery-code support. Swift, branching and CLI changes do not change this documentation-only web-auth choice. [Changelog](https://supabase.com/changelog.md).

Exact methods, paths, inputs, requiredness and response meanings are in `auth_transport`, `protocol_inputs` and `auth_contract` in the structured contract:

- Password sign-in: existing commissioned identity, email/password/CSRF and validated return. No account-existence detail in errors. Credentials are never logged or returned.
- Recovery: generic acknowledgement, browser-bound pending PKCE/flow transaction and exact permitted callback. An opaque pending protocol cookie is encrypted, host-only, purpose-bound and at most ten minutes or earlier provider expiry. No token table is invented. A missing verifier/different browser safely restarts; it does not bypass verification.
- Callback `code` is required. App `state` is conditional on the actual selected provider flow echoing it. PKCE verifier and expected flow remain mandatory. Cross-app OAuth/OIDC retains its own state/nonce gate. Do not assume unsupported provider parameters.
- TOTP: own-session factor list/enrol/challenge/verify. Enrolment requires verified first factor, and any policy-required assurance must be satisfied before protected work. Provider factor/challenge IDs are represented by expiring own-session opaque handles; enrolment material appears only in the person's own private setup response. No presumed SMS or recovery-code capability.
- Own contexts: only complete currently permitted facility/site/capacity paths, with effective `facility_site_uses`; no ungranted site names. Selection issues a session/actor/audience/scope/revision token of at most 15 minutes, never a grant. Working selection is per-tab in memory; no tab silently changes another tab's patient/site.

Signature/issuer/audience/expiry checks are followed by the existing actual provider session/user validity port and current actor/binding/authority checks. A valid JWT alone, or a generic `getUser()` call alone, is not asserted to prove all revocation semantics. The minimum live verifier's actual supported fields/role must be proved locally; missing mandatory freshness fails closed.

For initial single-process local deployment, server refresh uses per-session single-flight and gives concurrent responses the same current refreshed cookie result. No browser auto-refresh runs alongside it. Multi-instance deployment requires a separately proved shared coordinator/rotation strategy; that remains a hosting gate. No distributed logout or refresh guarantee is manufactured by this contract.

Password reset, MFA recovery and assurance policy follow actually configured provider/identity administration. Unsupported required assurance blocks the protected action; it does not auto-grant rights. Cross-app SSO, native apps and enterprise federation are outside this activation.

## 2. Public views and query semantics

Every output field in `shapes` has an exact physical source, a typed nested shape or an explicit derivation. Every relationship in `join_graph` is an actual FK in the physical plan; it is not dynamic client SQL. Public references resolve target public IDs, never internal UUIDs. Published choices return code, public version reference, field-permitted label, allowlisted chip token and display order.

The same row/field/relationship predicates apply before searching/counting/paging and to previews, detail, histories and sources. Forbidden fields are omitted; known missing permitted fields may be null. A failed/forbidden note read must not become an empty editable note. Child arrays expose authorised continuation when bounded; no silent truncation.

Initial patient lookup offers public ID/name and separately authorised exact normalised contact lookup. Contact search does not automatically expose the contact value or establish identity. No age-range filter/grouping is offered until an appropriate indexed predicate is selected. Extra projected DOB/reported-age context is field restricted; lack of DOB/phone is not a universal registration block.

Default page size is 25 with permitted 10/25/50 choices, maximum 200; fixed server key mapping, a stable public-ID tie-breaker, literal bounded search (128 characters), no arbitrary SQL/column input. Counts require the appropriate filtered-population projection; unavailable totals are omitted, not zero. Calendar windows are bounded to 31 days. A clear page-size preference does not grant query access.

Search/calendar/clinical lists batch permitted related summaries per page rather than issuing a network query per row. Local activation must inspect actual scoped index/FK paths and plans; no unmeasured performance claim or automatic index migration is made. There is no protected shared persistent cache in this slice.

## 3. Patient capture with optional contacts and addresses

Patient registration first commits its required patient/particulars/current-revision/reference graph under the existing allocator, audit and scope rules. It returns the exact patient public reference. Optional contacts/addresses are explicit subsequent patient-context commands, each with its own result, idempotency key and current authority. If a contact save fails, show **Patient registered — contact details pending**, preserving safely recoverable input under the current session. Retry that child, never recreate the patient.

`c05.contact.record` targets the existing authorised patient and yields a contact-use record. It accepts either an existing permitted source point reference **or exactly one** typed `new_point` child. The server binds that point to the new use and fixes `patient_record_ref` to `target_ref`. It rejects unrelated person/party/facility/site owner substitutions. Purpose, channel/value and current field restrictions are checked. A manually captured point cannot set checked/contactable evidence or its own normalised search value. It is not an OTP or representation check.

`c05.address.record` follows the same pattern with an existing source address or typed `new_address`, fixed patient use and actual partial/original text. Do not force full postcode/country/address completeness; reject an entirely empty fabricated address. Neither action modifies another subject's shared point/source or calls organisation party creation. Identity-domain port ownership remains singular; operation entry points are explicitly listed writers, not table CRUD.

These are append/new-use paths for this first capture. Editing an existing administrative particular or resolving identity uncertainty remains a separately authorised correction, not a right to rewrite signed source history. Known/unknown name, age source, contact and related-person authority continue to follow the UI specification and canonical profiles.

## 4. Booking, availability and changes

Availability is advisory until the commit guard. For initial locally confirmed booking, require an approved individual-clinician calendar with actual assignment/person/site/service match, a known session/offer link, exact start/end and site time zone. The half-open interval must fit active available material, not overlap unavailable material or another active exclusive reservation. Lock old/new calendar roots in stable order and re-evaluate inside the owning transaction. Every reservation writer, including standalone reserve, uses the same guard.

This is a selected initial capability, **not a universal rule that all clinics have one-slot capacity**. Unknown or group-capacity calendars remain unactivated for this local confirmation path, rather than guessed. Source-confirmed partial external arrangements retain source text and never create fake local reservations.

Confirm commits appointment material, applicable session association, reservation and history together. Reschedule targets the existing appointment, accepts exact desired start/end/session/calendar controls, releases/replaces only its own reservation and appends the actual change; a history row alone is not a successful reschedule. Cancel appends history, changes effective arrangement and releases its own current reservation while preserving arrivals and clinical work. Request preference is not booking, and absence of check-in is not no-show proof.

## 5. Reception and clinical work

C07 attendance paths now resolve `scheduling.attendances`; separate `/api/v1/reception/queues/entries` search/detail paths resolve queue entries. Commands and results identify the exact type, not one ambiguous “visit ID.” No queue configuration is a child of queue-enter. `c07.queue.configure` has its own current setup capability and version checks.

Attendance and queue entry are intentionally two recoverable actions. Successful check-in plus routing failure leaves one recorded attendance, a visible routing-needed result and a retry for that attendance/destination. Queue enter/call/redirect records attributable events and derives its routing state; redirect preserves the source and creates/reuses the intended destination entry under the same attendance. A later genuine arrival or independent queue responsibility is not globally collapsed by patient/date.

The doctor sees Waiting using the explicitly permitted queue query and Started using the consultation query. These are separate tabs/populations, not an invented combined global count. Starting care creates an actual clinical contact and checked participation; scheduled doctor is not automatically performer. Signing a note does not record departure.

## 6. Clinical author, exact note and signature

Clinical detail supplies permitted contact/participant/latest-note/attestation summaries, with exact note detail and bounded version-history queries. Worklists omit note body. Draft and signed versions are explicit; a later unsigned addendum cannot erase the original signature or be presented as an attested replacement.

The first editor stores one `body_text` with meaningful headings, not five new physical columns. For locally authored text, the server resolves the actual actor/person/work/clinical scope and creates or reuses the correct author participation. Caller-supplied external author labels cannot impersonate the local writer. Outside-history author capture remains a separate source path.

Save uses current expected material. Sign targets the exact saved note, locks/rechecks actual scope and version, computes the saved-material digest and records actual signer participation/time in an attestation. No body/actor/signature time is accepted on the signing action. There is no mandatory fake financial approval object; an independent approval is required only under an actually enabled applicable policy. Signed material is immutable, and addendum preserves original context. None of this sends records, closes an attendance or marks billing ready.

## 7. Database-backed options and access crosswalk

The structured contract selects the initial option families, codes, labels and colour tokens to publish later into existing `reference.code_sets`, `code_set_versions` and `code_values`. No rows were inserted. Runtime consumes published public version refs, preserves historical pinned values and rejects an unsupported new string as a command. UI does not hardcode option lists or allow arbitrary CSS. The backend finite transition handlers still enforce actual preconditions.

Rescheduling keeps arrangement confirmed and records a rescheduled history event. Routing derives waiting/called/redirected; note display derives absent/draft/exact-signed from note and attestation evidence. These are not a universal scheduled → reviewed → submitted lifecycle. Unknown values/source records do not become local milestones from a label.

Descriptive duties map to sets of **distinct** canonical `care.*` query/action capability definitions. They are documentation groupings, not runtime aliases granting their entire union. A role template deliberately selects its subset. Each request requires its exact capability in a complete current assignment, plus scope/field/relationship/clinical/state conditions; no prefix match or role-title inference.

## Activation and verification

Documentary G01–G08/G10 resolutions are selected. AI G09 stays separately deferred and does not block manual capture. Actual provider/session, published option setup, role/clinical authority, query plans, atomicity, retries and UI state/accessibility checks remain activation proof. There is no claim that a user, context, code option, Auth factor, database function or endpoint was created.

[Static validation](manual-flow-validation.json) and [negative metadata cases](manual-flow-negative-cases.json) check typed sources, join targets, ownership, transport and finite transition bindings; they do not execute SQL or HTTP. Run `python3 scripts/docs/check_manual_flow_contracts.py --self-test` alongside the whole-platform execution checker and docs checker.

[UI specification](../../applications/first-flow-ui-specification.md) · [Execution index](README.md) · [API](api-contract.md) · [Transactions](transaction-contract.md) · [Access](../../platform/access/initial-enforcement-contract.md)
