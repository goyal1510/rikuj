# Initial access, duties and bootstrap contract

Status: selected architecture baseline for P1.3, documented by Codex under Jayant's instruction on 30 November 2026. No roles, clinical privileges, users, grants or policy code have been provisioned. Concrete customer delegates and clinical/legal rules must be configured from actual authority; the illustrative profiles below do not establish that authority.

## Selected evaluation approach

Use a **typed, server-side, in-process access boundary**, with database-backed capability/role versions, scoped assignments, policy/projection versions, relationships and restrictions. Begin without CASL or an external graph service dependency. The first implementation does not need a generic user-programmable policy language. Reconsider an evaluator library only if the tested cases show a concrete gap; it must preserve the same semantics and trusted source facts.

This selects the typed-boundary option already compared in the [hybrid access model](hybrid-access-model.md#policy-engine-and-enforcement-options). It does not select a SQL translator or imply that an application decision library enforces database/file access automatically. The protected database transport, concrete predicates/constraints and driver choices remain P1.5/P1.6/P1.9.

RBAC groups supported actions into versioned role templates. ABAC evaluates current scope, dates, fields, resource state, policy and effect/version conditions. Relationship checks connect a particular actor to the actual work, patient, representation or recipient when required. An applicable explicit restriction wins over an otherwise valid grant. Missing authority never grants access; an expired unrelated assignment is not a universal ban on other valid work.

## Stable actions and governed configuration

Use dot-based action keys from one reviewed finite code registry. Role names, bindings, scope/period assignments and presentation labels are governed data. Adding a database string cannot create a new backend command or remove mandatory guards. Read/edit/sign/share/approve/execute/export are separate actions.

The following are initial action-contract names to carry into P1.6, not implemented handlers:

| Action key | Intended effect | Mandatory limitation |
| --- | --- | --- |
| `organisation.directory.read` | Read permitted operating/service context | Only applicable directory projection, not HR/payroll or patient charts |
| `organisation.directory.manage` | Maintain authorised setup details | No implicit operating/legal verification or all-site data grant |
| `access.assignment.request` | Request a specific bounded grant/change | Cannot nominate oneself as an automatically competent approver |
| `access.assignment.approve` | Decide an exact role/scope/effective-period proposal | Competent delegated grant authority and conflict checks; cannot self-elevate |
| `access.assignment.provision` | Apply the accepted grant effect | Exact current decision/effect, delegation limits and retry checks |
| `patient.registration.read` | Search/open permitted local registration | Filter population/counts before paging; registration projection only |
| `patient.registration.create` | Capture an intended local registration | Checked issuer/source/site, permitted fields, unknown particulars and retry identity |
| `patient.demographics.update` | Correct permitted registration particulars | Current version/source basis; no chart rewrite, scope change or disputed merge |
| `patient.contact.manage` | Maintain allowed purpose-specific contact uses | Shared contact/related-person claim creates no representation grant |
| `appointments.booking.read` | Read permitted booking/session work | Same operating/subject projection checks as direct detail |
| `appointments.booking.manage` | Request/confirm/change/cancel permitted booking | Actual requested/agreed state and source context; no clinical or financial effect |
| `patient.arrival.record` | Record actual arrival/walk-in context | An old slip/reprint is not another attendance; record true event precision |
| `clinical.consultation.start` | Start actual clinical work | Applicable system action, work/clinical scope and care relationship; requested doctor is not automatically performer |
| `clinical.note.sign` | Attest an exact clinical document/version when that workflow is built | Competent actual signer, applicable clinical authority, current version and restrictions; never an initial setup power |
| `records.document.upload` | Capture permitted evidence/metadata | Typed subject/purpose, restricted content handling and actual writer; upload is not review/signature |
| `records.document.read` | Read permitted file content/version | Metadata visibility is insufficient; exact body/version/subject permission |
| `records.disclosure.release` | Release an approved selection to its actual recipient | Separate request/authority, purpose, selected versions and effect; not enabled merely for reception upload |
| `reports.operational.read` | Read an approved operational metric/report | Scoped population/fields/window; no implicit identifiable drill-down/export |

Only keys with implemented checked handlers may be granted in the running application. The list can name future actions without enabling them. Exact input/output field sets and filterable keys remain owned by the existing dictionaries/profiles and the next command contract; no broad `*.manage` wildcard is implied.

## Functional profiles, not blanket hierarchy

| Profile | Suitable initial duties when explicitly assigned | Does not imply |
| --- | --- | --- |
| Owner/management | Approved operational reports and separately assigned setup powers | Automatic clinical, payroll, bank, grant-approval or patient-export access |
| Facility/clinic administrator | Delegated directory/setup; bounded access-request/provisioning duties where actually authorised | Ability to publish any role, approve their own elevation, sign notes or read all charts |
| Reception/registration staff | Scoped registration/contact/booking/arrival and permitted intake upload | Clinical assessment/signature, general disclosure or financial approval |
| Doctor | Applicable clinical work, relevant permitted patient context and competent signing when built | Other-site care, another operator's records, refund or access approval |
| Nurse | Applicable nursing/intake/care duties within actual scope | Doctor signing, prescribing, all patients or finance authority from the role name |
| Accounts/finance staff | Relevant financial work when those modules are built | Full clinical chart, clinical sign-off or unconstrained payout approval |
| Records/disclosure function | Request/review/release duties where separately assigned | Universal access from file possession or an MRD/job label |
| Company support/service actor | Exact approved support or automation task | Hospital administrator or unrestricted project access |

One small-clinic person can hold multiple valid scoped duties. A generic `staff` label grants nothing by itself. The engine evaluates actual capability paths and required independence for the particular effect; there is no hardcoded role-name ladder or universal `admin` bypass. Clinical competence and local scope are not created by a software checkbox.

## Protected request decision

1. Verify the actual authentication issuer/subject and resolve the local actor. Load current applicable assignment, policy and restriction facts server-side; editable profile metadata and UI claims are not authority.
2. Resolve exact operating context, action, typed resource/source version and required sites. Validate every referenced endpoint; a readable parent does not authorise arbitrary linked records.
3. Find an applicable complete capability path for each required scope. Never combine a capability from one unrelated assignment with scope from another.
4. Apply all required relationship, clinical, field, state, time and approval/effect conditions. Resolve conflicts and applicable explicit restrictions; uncertain authority does not become allow.
5. For reads, constrain search/filter/count/population before paging and project only allowed fields. For writes, validate an exact field allowlist and current expected version; callers cannot set audit identity, scope, approver or confirmed milestones through a generic update.
6. Recheck authority/effect applicability at the final protected operation. Capture actual actor/action/policy/target/version/result evidence without logging full clinical content or credentials. Return a minimal safe projection or controlled denial/conflict.

The same contract applies to server-rendered pages, APIs/actions, search/count/export, file bodies, scheduled work and service actors. UI visibility is only a convenience. An unknown/unauthorised detail reference must not reveal another business's existence through a richer response; P1.6 must specify consistent not-found/forbidden and retry responses.

## Scope changes, revocation and partial records

On a business/site switch, discard prior scope-specific selections, detail panels and client cache entries; resolve the next context and queries again. Saved filters/page size/columns may persist only within the allowed actor/page/context preference contract. They cannot widen projections or permission.

For a combined record requiring two sites, full access needs both applicable paths and all other conditions. A separately authorised meaningful partial projection must be explicit; otherwise deny the complete view. Do not silently drop hidden portions and call it complete.

New operations after a committed revocation/restriction must use the new facts. Long-running work must recheck at protected execution/delivery boundaries. A previously committed action/document is preserved as history; downloaded material is not assumed recalled. Exact transaction ordering/locking and request-cache lifetime must be specified and tested in P1.6 before claiming runtime revocation guarantees.

## Initial administrator bootstrap

Reuse the existing [bootstrap contract](../../architecture/foundation-contracts.md#proposed-bootstrap-sequence-without-inventing-users) and [actor/authority dictionary](dictionary.md), rather than inventing another bootstrap table:

1. A trusted setup procedure binds a real commissioned human/service identity to the actor and records the actual operating-authority basis. A public sign-up never makes its user the facility owner.
2. Create only the necessary provisional setup context. The genuine initial actor's audit self-reference, if used, must be selected explicitly in P1.4; never invent a user UUID to satisfy a field.
3. Record a bounded, expiring setup authority event with exact scope and permitted setup effects. It must not publish or assign clinical/financial/disclosure powers through a supposedly harmless directory/role operation.
4. Establish reviewed role/policy/projection definitions and ordinary scoped assignments under that accepted setup basis. One-doctor clinics need no invented second employee or committee, but the explicit setup path cannot become self-approval for ordinary protected financial/clinical acts.
5. Close/revoke/expire setup authority after provisioning. Preserve the issued ordinary grants and historical evidence; no ongoing emergency `superadmin` fallback.

How the actual first identity is commissioned is a later local/onboarding operation, not executed here. Subsequent approvals/delegations use their own actual authority, scope, version and conflict rules. Documenting a capability does not commission an approver.

## First-slice paper acceptance matrix

| ID | Assumed facts | Required result |
| --- | --- | --- |
| ACCESS-01 | North reception has current registration action/scope and patient has North registration binding, no booking | Allow minimal registration search/detail immediately |
| ACCESS-02 | Same actor requests clinical note/body without the clinical/document projection | Deny, including hidden-field filter/count/export paths |
| ACCESS-03 | Actor has North reception and South signing only | Deny North signing |
| ACCESS-04 | Full clinical resource requires both sites; actor has only North | Deny complete resource; partial only via a separate defined projection |
| ACCESS-05 | Clinician has applicable complete grants, accepted clinical scope/work relationship and both required sites | Allow the specifically permitted clinical action/version, subject to restrictions |
| ACCESS-06 | Old assignment expired but another valid exact-scope grant exists | Evaluate valid path; no unrelated global ban |
| ACCESS-07 | Applicable current signing suspension exists | Deny signing despite a role otherwise allowing it |
| ACCESS-08 | Actor is manager/owner or created the record, but lacks required clinical action | Deny clinical access/action based solely on that fact |
| ACCESS-09 | Shared phone/booker/helper relation, no representation/disclosure authority | Do not grant chart/report access |
| ACCESS-10 | Independent lab/support actor knows patient's public ID | Deny unrelated local chart and metadata access |
| ACCESS-11 | Client supplies another actor, site, approved flag or extra protected field | Reject unauthorised inputs; server derives actor/scope/decision result |
| ACCESS-12 | File upload/read metadata is permitted but body/version access is not | Do not issue file content or an unrestricted URL |
| ACCESS-13 | Pending role request tries to approve itself or grant beyond delegation | Deny ordinary self-elevation; bootstrap may apply only to its exact setup subset |
| ACCESS-14 | Actor's grant is revoked before a later protected action | Later action fails on current facts; existing historical attribution stays |
| ACCESS-15 | Service actor retries across business scope | Reject wrong-scope execution and preserve intended-operation retry identity |
| ACCESS-16 | Manager has aggregate-only report access | No automatic row drill-down, identifiable export or hidden-population count |

P1.3's architecture/evaluator choice, functional boundaries, bootstrap design and paper outcomes are documented. Field-set implementation, physical grant/RLS predicates, actual delegates, concurrency rules and executable access tests remain explicitly pending; no production permission matrix has been applied.

[Existing field profiles](field-policy-profiles.md) · [Approver resolution](approver-resolution.md) · [Organisation scope](../../domains/organisation/operating-context-and-scope.md) · [Application boundary](../../applications/initial-application-boundaries.md)

## First-flow capability reconciliation

The [manual contract](../../architecture/execution/manual-flow-contract.md) owns the finite descriptive-duty to registered-capability crosswalk. Descriptive names are not runtime aliases, role unions or prefix permissions. Patient-targeted contact/address capture and queue setup are distinct actions; reception queue entry cannot create queue definitions. Each nested projection and action checks current record, field and scope authority independently.
