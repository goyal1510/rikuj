# Initial actor and administrator bootstrap

Status: selected P1.4 design, 30 November 2026. No person/Auth user, credential, actor, project, grant or migration has been created. This makes the previously described [bootstrap boundary](initial-enforcement-contract.md#initial-administrator-bootstrap) concrete without inventing customer delegates or clinical authority.

## Purpose and trusted entry

Bootstrap resolves the initial dependency: every app record needs actual actor attribution, but the first actor does not yet exist. Use one explicit trusted setup procedure, never a public sign-up callback, email-domain inference, `is_admin` checkbox or normal API fallback.

Prerequisites for later execution: reviewed migrations for actor/binding/audit/numbering/setup metadata; the intended project identity; a separately commissioned real initial operator; an actual verified Auth issuer/subject; and a short-lived controlled provisioning connection. No default email, environment secret or example UUID in this document is a commissioned operator.

Verify the real Auth identity through a supported server verification path, then match the separately authorised operator identity and intended scope. [Supabase's user verification documentation](https://supabase.com/docs/reference/javascript/auth-getuser) describes a server-authenticated user lookup. Its [user documentation](https://supabase.com/docs/guides/auth/users) warns that user-editable metadata is not authority. Identity verification alone does not establish business ownership or clinical privilege.

## Atomic first installation

The trusted provisioner must serialize first-bootstrap attempts under a single installation-scoped database lock and check the stored state inside the transaction. An empty actor table alone is not authorisation to run bootstrap.

1. Verify external identity/commissioning basis and planned setup effect before the transaction; ensure it is still applicable at protected execution. Never hold the database lock while waiting for a login, upload or external network response.
2. Pre-generate the initial local actor's UUIDv7 in the trusted process. Allocate its `SYS-ACT` public ID through the bounded native system-numbering path, not a not-yet-created business counter. Finite system sequence objects can exist as infrastructure before application metadata rows.
3. Insert the real actor with `created_by = updated_by = its own id`; the database supplies matching creation/update instants. This is a restricted **first-actor-only audit identity exception**, not an ordinary ability to impersonate a nonexistent actor. Physical self-FK/guard behaviour must be tested; PostgreSQL supports [self-referential foreign keys](https://www.postgresql.org/docs/18/ddl-constraints.html#DDL-CONSTRAINTS-FK).
4. In the same transaction, create the exact verified issuer/subject binding, system namespace/kind/counter metadata, required provisional operating context and setup event, attributable to this actor. Respect logical dependencies and all six columns; no missing audit actor is bypassed with null or a made-up service user.
5. Create the existing `bootstrap_authority_event` with real basis, exact record-authority scope, a known setup-only effect/action allowlist, and an explicit expiry. Initial implementation maximum: 30 minutes from the recorded setup start; completing the work closes it earlier. This is an internal bounded technical window, not a statutory deadline.
6. Provision only the reviewed bounded setup capabilities/ordinary assignments required by the actual commissioning. Prevent setup effects that publish/assign clinical signing, financial execution or unrestricted support powers indirectly. Decide permitted grant effects, not merely the name of an `access.*` command.
7. Record completion/operation result and close the setup event before the successful transaction commits. Runtime operations cannot reopen it. Return the committed actor/setup result only after commit.

The first actor may be active while possessing no care/finance grant. System-actor identity and actual clinical/operating/financial authority remain distinct. Lack of a person/workforce/credential link does not require inventing one merely to bootstrap metadata.

## Retry, failure and expiration

Use a stable installation/setup operation identity. A retry after commit returns the existing safe result when the expected principal/effect matches; it cannot create another root actor or reissue expired setup powers. Different principal/effect under the same key conflicts. If any local step fails, roll back the application records/decisions together; native system sequences may leave unused numbers, which are acceptable.

If external verification succeeds but the database transaction fails, no fake completed setup is recorded. Reverify/reconcile on retry. If the 30-minute bound expires before completion, do not commit/activate stale setup effects. A new expressly commissioned setup attempt is separately recorded and limited; failed attempts do not create an unlimited runtime bootstrap path.

Other staff users bind to actors through ordinary authorised onboarding. A newly onboarded business in the same installation uses a separately commissioned bounded operating setup context; it does not invoke the first-actor exception again. No third-party hospital becomes administrator merely because it shares the project or a commercial account.

## What the first administrator receives

Only the exact operating/directory and bounded access-setup duties commissioned for the relevant scope, with current role/policy/projection versions and evidence. No owner-name shortcut to clinical charts, prescriptions, note signing, payouts, HR/payroll or unrestricted exports.

Ordinary clinical/financial/disclosure delegates must be provisioned from their actual applicable authority and evidence before their workflows are enabled. A solo doctor's multiple capacities may be legitimate, but cannot be inferred from first login; do not invent another employee/approver or pretend the setup event verifies competence. Domain onboarding must specify any applicable independence or sole-practitioner rule before enabling those actions. This is downstream domain configuration, not a reason to expand the bootstrap bypass.

## Recovery and credential boundaries

Close the one-time setup permission/connection after completion. The runtime actor/role has no power to recreate the first-actor exception, disable audit guards or reset numbering. Normal access changes and recovery use explicit separately authorised procedures with actual target/scope/reason and audit; loss of an account does not justify deleting grants/history or choosing an arbitrary new administrator by email.

Use the one hosted project arrangement in the [environment policy](../../architecture/environment-policy.md). An initial-setup retry is not permission to drop/reset that shared project. Actual project/operator information will be supplied during the later authorised setup operation, not committed as secrets or inferred from another repository.

## Required implementation proof

| ID | Case | Expected result; no provisioned actors or runtime test yet |
| --- | --- | --- |
| BOOT-01 | Real commissioned identity completes first setup | One actor/binding and bounded completed setup result; every row has all six columns |
| BOOT-02 | Public sign-up or editable metadata claims administrator | No bootstrap/grant from that claim |
| BOOT-03 | Two attempts race for the first installation | Lock/state check produces one intended initial result, not two roots |
| BOOT-04 | First actor's audit FK/guard sees no prior actor | Only the exact trusted self-reference path succeeds; ordinary actor forgery fails |
| BOOT-05 | Failure after actor creation but before setup completion | Transaction rolls back; no orphan grants or falsely completed setup |
| BOOT-06 | Same setup key retried after commit | Existing matching result; no reactivation or another actor |
| BOOT-07 | Principal/effect changes or setup expires | Conflict/denial; no stale grant reuse |
| BOOT-08 | Indirect role publication attempts clinical/financial powers | Reject effect outside setup allowlist |
| BOOT-09 | Setup completed, caller invokes bootstrap through runtime | Deny; ordinary authorised onboarding/recovery only |
| BOOT-10 | Second business/staff account is onboarded | No new first-actor exception or cross-business authority |
| BOOT-11 | Native numbering metadata gets first IDs | No recursive counter call or fabricated writer; unused system numbers acceptable |
| BOOT-12 | Setup retry in the shared hosted project | No schema reset, counter rewind or deletion of real records |

The field definitions remain the existing [actor/auth-binding/bootstrap dictionary](dictionary.md). This document selects execution semantics, not extra universal entity tables.

[UUID generation](../data/uuid-generation-contract.md) · [Audit contract](../data/audit-write-contract.md) · [Implementation checklist](../../product/implementation-checklist.md)
