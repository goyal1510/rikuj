# Operating organisation, patient registration and access scope

Status: selected conceptual boundary for the first implementation slice, prepared by Codex on 30 November 2026 under Jayant's instruction. Completes the P1.2 paper contract; physical keys, constraints, namespaces and data migrations remain pending. This narrows the existing logical model rather than adding another entity dictionary.

## Meanings and canonical owners

| Concept | Meaning for implementation | Existing logical owner |
| --- | --- | --- |
| Customer/account relationship | The commercial relationship through which a business uses Rikuj; subscription/entitlement can enable a service but does not grant an individual chart access | Exact physical account/entitlement representation remains P1.5; do not equate it to a patient, legal party, facility or site |
| Party | Source-scoped individual/organisation acting in a stated capacity | [Organisation dictionary](dictionary.md): party, party-person capacity and party relationship |
| Operating responsibility | Which party operates which facility, in what capacity/period | Organisation dictionary: operating responsibility |
| Facility | The named clinic/hospital/establishment operation and its service context | Organisation dictionary: facility; legal registration scope remains source/local-context dependent |
| Site | A place used for that operation; building/location hierarchy does not create a new operator | Organisation dictionary: site and facility-site use |
| Location | A meaningful physical subdivision, such as a room/ward/bed position where relevant | Organisation dictionary: location; bed occupancy/readiness remains downstream |
| Department/team | A function or team that can work across sites | Organisation dictionary: department and department-site assignment; not a room or an implicit all-site grant |
| Service/session | Work offered, where/by whom it may be delivered, and a scheduled offering when applicable | Organisation dictionary: service definition/offer/location and session-offer link; [clinical dictionary](../clinical-care/dictionary/people-and-access.md) owns service session |
| Person and work | A person can have engagements and assignments with different operators/sites | Organisation dictionary plus the existing person record; employment, credentials, clinical scope, roster and system account remain distinct |
| Local patient registration | A patient record issued in a defined facility/issuer context with its own supplied particulars/references | [Patient-record dictionary](../clinical-care/dictionary/people-and-access.md#dictionary-record-patient-record) and [registration model](../patient-access/registration/entities/patient.md) |
| Record authority and resource scope | Who maintains a record and which concrete business/facility/site/service/resource conditions constrain its use | Organisation dictionary: record-authority scope and resource-scope binding; [IAM dictionary](../../platform/access/dictionary.md) owns grants/scopes/restrictions |

There is no universal `customer = organisation = facility = tenant` identity or fixed hierarchy. The physical design must identify the chosen isolation key(s) explicitly; a top-level account ID alone is not sufficient to decide every record's access.

## Working-context selection

The application resolves the actual authenticated actor, then lists only selectable current contexts. It loads business/facility/site/service relationships from trusted records. A user-supplied selector, header or public ID is input to validate, not evidence of membership.

For one clinic, the sidebar may show one business and clinic without extra hierarchy controls. A hospital may expose a site selector and authorised multi-site views. A group-wide operational view requires its own explicit scope/projection. An absent selector means unresolved context, never every business/site. A user's saved default must be rechecked at login and after a scope change.

Facility-wide assignments cover sites only through the accepted current scope-membership semantics; naming a parent or matching a path string does not grant descendants. Adding a site to a facility is not automatically a cross-business sharing decision. Exact scope membership/change rules and FK representation are P1.5 work.

## Patient visibility before an appointment

A newly registered patient gets a trusted issuer/record-authority context and the relevant intake/site scope association when captured. Reception with a current applicable registration grant can see the permitted registration projection immediately. **An appointment, bill or clinical record is not required to make that patient visible.**

Use the existing resource-scope-binding purpose for this association; do not create a fake appointment or consultation. The actor cannot enter an unrelated site's binding to widen access. If intake site or source responsibility is uncertain, retain that uncertainty in an explicitly restricted intake context with an eligible resolver; do not silently make the record all-site or fabricate clinical attendance.

A second appointment at another site does not by itself create another patient registration, move the record's ownership or expose all historic documents. It adds actual service/attendance context. Administrative registration access, a particular clinical contact, a restricted document and a financial record may have different projections and applicable scope. Their exact binding/transition rules are part of the physical/API brief, not an assumption that one patient's entire chart has one permanent visibility label.

## Fictional operating example

Names below are aliases, not selected public-ID formats, verified legal entities or inserted database records.

| Alias | Assumed meaning | What must stay separate |
| --- | --- | --- |
| Sunrise Health | Operating party/customer relationship | Commercial onboarding, operating authority and individual access grants |
| Sunrise Hospital | Facility operated by Sunrise Health | The facility's legal registration facts are not inferred from this example |
| North and South | Two sites used by Sunrise Hospital | Site-specific work/record grants; rooms at each site have separate location context |
| General Medicine | A department working at both sites | Shared team does not grant all staff access to both sites |
| Dr Kavya | One person with one engagement and two site assignments | Ending South assignment need not end North work, person identity or credential history |
| Meera | Patient registered by the Sunrise Hospital issuer at North | Patient registration, appointments, actual clinical work and account/login are distinct |
| Lakeside Diagnostics | Independently operated laboratory | Separate operator/data authority; referral or co-location is not chart access |

Reception at North can find Meera's permitted registration before any appointment. A South-only receptionist is not automatically entitled to that North-scoped view. If the business deliberately permits a broader registration directory, it needs an explicit current projection and grant; it does not reveal clinical details by default.

If Meera attends South later, maintain the actual attendance and applicable scoped association to the existing issuer-local registration after authorised resolution. Do not manufacture a duplicate patient or silently widen all linked records. If another independent operator registers her, keep that operator's own registration/source reference. A checked relationship or explicit authorised exchange can connect records; no global patient merge is inferred.

## Records involving two sites

For a record explicitly requiring North and South, a complete view/action requires applicable complete permission paths for **both** sites plus the relevant field/relationship/version conditions. A North reception grant and South signing grant cannot be combined into North signing authority.

If only one site is authorised, deny the complete combined record. A limited projection is allowed only when separately specified, authorised and meaningful; it must not be labelled the complete record or disclose hidden-site counts/attachments. This is not a rule that every record for a patient who once visited two sites now requires both clinics. Derive requirements from the particular resource and action.

## Partner and ordinary-change boundaries

An accepted outside request identifies sending/receiving operator, patient/source reference, item/version and work/sharing purpose. It creates no universal person match or shared chart. A shared employee, family contact, group brand, premises or software project is insufficient.

Changing an address, department, engagement, site use or assignment takes effect in its own context and period; it does not rewrite earlier clinical events, original issuer references or signed evidence. Moving sites is not automatically a new facility/registration. Closing a site ends or restricts applicable future work through explicit rules, not deletion of history. Physical period/constraint/amendment rules remain P1.5/P1.8.

## Paper scope checks

| ID | Case | Expected decision |
| --- | --- | --- |
| SCOPE-01 | North reception registers Meera, no booking exists | See permitted North registration fields immediately |
| SCOPE-02 | South-only receptionist searches North's restricted registration directory | No unauthorised record/count/contact disclosure |
| SCOPE-03 | Authorised North and South clinician opens a two-site complete resource | Allow only when both compatible paths and clinical/field conditions are satisfied |
| SCOPE-04 | North-only clinician opens that same two-site resource | Deny complete view; no implicit partial chart |
| SCOPE-05 | Doctor has North reception and South signing roles | Deny North signing; never stitch capabilities/scopes |
| SCOPE-06 | Department works at both sites | No additional grant merely from department association |
| SCOPE-07 | Dr Kavya's South assignment ends | Re-evaluate South work; preserve legitimate North work and past attribution |
| SCOPE-08 | Lakeside receives one authorised report version | No access to unrelated notes, future versions or other patients |
| SCOPE-09 | Another operator registers the same named patient | Preserve separate local registration; no automatic identity merge or shared access |
| SCOPE-10 | Client selects a different business/site in a request | Validate current assignment and record endpoints; selector cannot grant access |

These are documentary acceptance cases, not executed queries. P1.2 is complete as a conceptual operating/scope contract; physical reference mapping, grant membership and runtime enforcement are separate remaining tasks.

[Initial application](../../applications/initial-application-boundaries.md) · [Access enforcement](../../platform/access/initial-enforcement-contract.md) · [Implementation checklist](../../product/implementation-checklist.md)

## Subsequent physical decision

The [P1.5 specification](../../architecture/database/README.md) selects `platform.data_spaces` as the technical isolation root, separate from the commercial account/legal party/facility/site model, with required same-space ownership/FKs on business tables. Resource scope uses a concrete typed-reference union and explicit authority/site bindings; the original business/scope distinctions above are unchanged. This is a documented representation refinement, not a deployed tenant system.
