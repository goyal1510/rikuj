# Access, roles and database guard contract

Status: P1.5 specification, not deployed policies. Implements the selected [access model](../../platform/access/initial-enforcement-contract.md) and [audit write contract](../../platform/data/audit-write-contract.md). All application schemas are private and unexposed; that is insufficient by itself to authorise a row, field or file.

## Database roles and entry paths

| Role | Intended privilege | Prohibited use |
| --- | --- | --- |
| rikuj_owner | NOLOGIN object owner; migrations assume ownership only through separately authorised operator | Application traffic, browser credentials or routine job writes |
| rikuj_runtime | Restricted LOGIN/NOINHERIT/NOBYPASSRLS server connection; no DDL/TRUNCATE/role administration | Raw SQL endpoint, browser/Data API table access, owner/service-role bypass or disabling guards |
| rikuj_bootstrap | Separately controlled temporary provisioning identity with reviewed setup-only effects | Public sign-up fallback, unlimited self-grant or ordinary clinical/financial work |
| rikuj_job | Separately scoped server worker identity using actual local service actor and the same guards | Impersonating the initiating human or using another business's context |
| anon / authenticated / PUBLIC | No direct application table/schema mutation/selection grants; normal browser uses the server application | Generic cross-schema table/RPC access |

Role creation/credentials and exact granted column/object lists are later reviewed migration/operator work. Supabase Auth and managed Storage keep their platform ownership; do not alter their tables to add our common columns. No live credential/project information is stored here.

Enable and FORCE RLS on application tables. Do not grant owner/bypass privileges to runtime/job roles. PostgreSQL's [RLS documentation](https://www.postgresql.org/docs/18/ddl-rowsecurity.html) distinguishes role/grant checks from policies and notes owner/bypass behaviour; [Supabase's guide](https://supabase.com/docs/guides/database/postgres/row-level-security) also makes clear that exposure, grants and policies are separate boundaries.

## Trusted transaction context

The server verifies current provider identity and resolves the exact issuer/subject binding and active actor. Inside a restricted transaction, set transaction-local issuer/subject, actor, data-space, command/operation and relevant expected revision context through a typed adapter. Never trust user_metadata, arbitrary headers/body actor IDs or an old cached capability union. An absent selector is not all businesses/sites.

`current_setting`/a custom context variable is not a cryptographic identity proof. This design trusts the authenticated server boundary and protects its credentials/prepared statements. If that restricted SQL credential or arbitrary SQL execution is exposed, context could be forged; RLS cannot rescue an application that grants its own connection to clients. P1.6 must specify adapter verification, error/reset and transaction ordering and tests must exercise SQL-injection/context-spoof routes before claiming runtime safety.

Every insert/update runs the common guard with the actual actor. Default stamp expressions are convenience, not a bypass. Context dies on commit/rollback, including pooled reuse. Internal counter/audit/reference writes are limited side effects of the checked command; users do not receive generic `counter.update`, `audit.edit` or arbitrary `record_reference.create` powers.

## Predicate families

These are exact semantic predicate requirements to translate into reviewed policies/guards; full executable SQL is deliberately not created here.

| Family | SELECT requirements | INSERT/UPDATE requirements |
| --- | --- | --- |
| Global reference/control | Runtime reads only deployed code/kind/field metadata needed by the current trusted operation; data-space roots only when their id is an authorised selected context | Ordinary users cannot publish registries or edit counters. Controlled maintenance/bootstrap validates finite implemented kinds, code families and effect limits |
| Actor/auth binding | Verified current issuer+subject resolves one binding; actor-self/minimal grant/onboarding purpose only, never directory enumeration of every Auth identity | Trusted binding/provisioning commands only; current actor immutable identity, no user-controlled role metadata or arbitrary actor UUID |
| IAM policy substrate | Necessary actor/delegation/context facts for current request; not an end-user role/grant browser API | Checked role/scope/delegation/restriction/decision commands; compatible exact paths, finite capabilities and sealed material versions. No self-elevation or grant from name/title |
| Business directory/workforce | Current data-space plus function/site/field projection; payroll/personnel/credential evidence is not ordinary reception directory data | Explicit setup/work/credential action; composite endpoint scope/period checks; actor cannot move a record into another data space |
| Patient/clinical/attendance/evidence | Actual local subject/source, record authority and required sites plus action/clinical/relationship/field conditions before counts/paging/body disclosure | Current matching action, source version/row_version and allowed fields; no arbitrary scope/audit/approver changes, no local clinical assertion from outside source receipt |
| Shared contact/address values | At least one applicable authorised holder/use path for the necessary value projection; usage records themselves remain individually scoped | Single exact holder on each use, same-space value/source; no phone/name uniqueness or identity/representation inference |
| Operation/audit/reference metadata | Only actual current operation target and permitted metadata; unknown/forbidden target does not produce existence disclosure | System-derived context; immutable meaningful audit; operation retry checks and concrete target FKs; no caller-editable audit/history |

RLS constrains authorised rows, not a whole field policy. Protected queries explicitly select permitted columns and constrain filter/sort/group/export keys before count/pagination; raw ORM rows/select-star results are not user-facing DTOs. Hidden menu items alone are not access control. P1.6 supplies exact command/read projection contracts before handlers exist.

## Avoid recursive policies

Implement the policy-fact dependency graph in layers, not `can_access()` on every metadata table:

1. Non-PHI reference/kind contracts are fixed read-only metadata for the restricted server role.
2. Verified issuer/subject binding, current actor, own assignment and delegate facts use narrow identity/context predicates, not the final business-resource access helper. Delegation visibility uses its actor columns, not recursive checks on source assignments.
3. Required role/policy/projection/scope/member/restriction/clinical facts are loaded by the internal trusted authority boundary for the actual actor/data space. Business data policies may invoke the checked predicate over those facts. These records are not exposed through general table APIs.
4. Resource/site/subject permission evaluation consumes those facts. Resource-scope metadata lookup is an internal data-space/typed-target lookup; it must not call the same final predicate recursively.

All predicate/guard helpers are schema-qualified SECURITY INVOKER with constrained grants and no request-built SQL. No SECURITY DEFINER workaround or independently mutable effective-grant cache is selected. The actual policy graph, fact-column grants and representative query plans must be tested for recursion/leakage before runtime privileges are enabled. A safe local failure blocks enablement; it is not permission to broaden grants.

## Scope semantics and constraints

A business-owned FK uses (data_space_id,target_id) → (data_space_id,id) whenever both endpoints are business-owned. Global/mixed endpoint cases use a concrete FK plus a static cross-context guard: the target must be explicitly platform-global or exactly the same business context; missing context is denied. Global actor/provenance references to business evidence are commissioning-only restricted facts, never a chart-sharing channel. No arbitrary cross-space person/source pointer is accepted.

A scope member contains exactly one selector. The initial combination semantic is **dimension_and**: OR alternative values within a dimension and AND different dimensions. An empty scope grants nothing. Every required site of a complete resource must still be covered by a compatible complete capability path; grants from unrelated sites cannot be stitched. Only a separately defined meaningful partial view can omit a restricted portion.

Initial patient registration creates a typed resource reference and an explicit record-authority/intake-site binding before any appointment. A new later attendance adds its own scoped context rather than automatically making the entire patient chart require every historical clinic or exposing it to all clinics.

## Creating a record before its scope exists

Do not solve the create/read circularity with a permanent `created_by = current_user` read policy. The protected create command pre-generates the new UUIDs, validates its exact create grant and proposed issuer/intake site, explicitly defers the necessary target FKs, and inserts the typed target reference and approved scope binding before the patient/contact row. These pending metadata rows are an internal part of the same checked create, not an API for linking arbitrary existing records. An existing target requires the separate authorised link/correction path.

The new patient/current revision or contact/participation graph then inserts under that scoped create context. Static G-SPACE/G-TYPED/owner guards validate the real target, compatible fields and required bindings at commit. An incomplete graph rolls back; no pending reference/binding is committed as an unchecked UUID or fake patient. Normal later reads use the actual committed bindings and have no temporary creator bypass. P1.6 must make this ordering explicit in the command transaction, and DB-05/06/15 must exercise it.

Likewise, creating the first operation record cannot require an already-existing operation record/counter. Acquire a transaction-scoped lock for the canonical namespace/actor/command/idempotency tuple before the lookup. Hash collisions may serialize unrelated keys but must never equate them: the stored full unique tuple and digest decide identity. For a new operation, pre-generate its UUID, allocate its own OPN reference under that checked entry, insert the operation and only then allocate target records. Matching retries reuse the committed result; altered material input conflicts. All locks follow operation-entry then stable counter/parent order, with no external call while held. This is a bounded trusted command-entry case, not a caller-controlled exemption.

## Guard responsibility map

| Guard | Exact responsibility / timing |
| --- | --- |
| G-COMMON | BEFORE insert/update: actual actor, stamp defaults, immutable keys/creation, no-op detection and controlled row_version increment; bounded first-actor exception only for trusted provisioning |
| G-ID | Table kind + namespace + public_sequence exact format, v7 primary IDs, namespace/data-space compatibility and SYS technical exception; native system metadata bootstrap checked at commit |
| G-SPACE | Concrete FK scope, same site/facility/location/person relationships and permitted global target; deferred where graph is constructed atomically |
| G-VOC | Paired code/version, exact vocabulary family, recognised local machine meaning, published/pinned historic version; unknown source labels remain source text |
| G-SOURCE | Exact Subject/Provenance/EventTime conditional rules; meaningful unknown descriptions and source basis, no fabricated dates/IDs/actors; evidence source/self/lineage conditions |
| G-TYPED | Exactly one finite concrete target in record_references, target kind/context matches, no arbitrary type/id SQL; protected dereference permission separate |
| G-MATERIAL | Parent/child material revision lock/bump; sealed published/granted semantic definition cannot change under an existing decision or scope |
| G-DECISION | Exact immutable effect/request/policy/decider path; direct vs delegated vs bootstrap rules and real-principal conflict checks; current executor recheck |
| G-PATIENT-REVISION | Same-registration current revision pointer and exact current/snapshot equality; no unversioned write or mutation of old snapshots |
| G-OPERATION | Atomic operation key/digest/result, current scope, counter order and single confirmed local effect; no replay as another record |
| G-LINEAGE | Self/cycle and period checks for location/supersedes/prior-arrangement/source relationships; lock the relevant owning hierarchy/record before concurrent changes |

No guard recursively writes action audit events for its own audit-row stamps. Commands emit meaningful audit/effect evidence explicitly. Checks involving another table are constraint triggers or checked command predicates, not falsely immutable lookup CHECK functions. Clock-sensitive authority is re-evaluated on execution rather than permanently encoded in a CHECK using now().

## Mutability, denial and future features

No ordinary DELETE/TRUNCATE/cascade is enabled; end/restrict/retire or append corrections. Signed/append-only records do not become editable because an audit guard exists. The table-level append-style designation allows only its stated controlled lifecycle fields, never rewriting source/content history.

A permission denial/unknown public reference gives a consistent safe external response per P1.6; no hidden-row counts, reverse contact-use list or attachment URLs. Unauthenticated events without a real local actor stay safe operational logs rather than fabricated rows. File bytes, patient/helper portal, company support sessions, disclosure release and external sends remain gated/deferred even though future concepts exist in research.
