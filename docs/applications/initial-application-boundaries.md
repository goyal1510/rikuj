# Initial application and authentication boundaries

Status: selected design baseline for the first implementation slice, prepared by Codex under Jayant's instruction on 30 November 2026. This is a documented implementation decision, not a running application or approval of every earlier candidate page. See DEC-007 in the [decision register](../decisions/README.md).

## Initial application

Start with **one responsive staff web application**, with the working implementation path `apps/care/web`. Its user-facing brand is Rikuj. `care` is a repository boundary, not a restriction to consultation work: the application can progressively include reception, clinical work, hospital operations, diagnostics, pharmacy, finance and management.

Clinic and hospital are configurations of available services and authorised work, not separate copies of patient/business logic. An independently operated laboratory, pharmacy or home-care business may eventually use applicable modules of the same staff application under its own operating/data scope. That does not give its staff another business's records. The eventual customer/specialty target remains open.

The first built scope is organisation/service setup, staff access, patient registration, appointments/walk-ins, arrival and doctor consultation start. Other researched functions remain planned rather than generated as empty applications or hundreds of placeholder routes.

## Surfaces and trust boundaries

| Surface | Initial treatment | Data and authority boundary |
| --- | --- | --- |
| Staff web | Build first in `apps/care/web` | Current staff/service assignment and permission within the selected operating scope; no global chart from being logged in |
| Management and facility administration | Authorised workspaces/pages inside staff web | Management reporting, directory configuration, access administration, clinical and financial actions are separate powers |
| Patient and authorised-helper access | Future client; do not scaffold now | Subject/representation and released-content checks, not a staff membership or a phone/name match |
| Independent partner access | Future limited channel or integration, depending on actual work | Exact accepted request, subject, item/version, purpose and recipient; no shared chart from a referral |
| Rikuj company operations/support | Future separately bounded company surface | Company employment does not make someone a hospital administrator; actual support access needs a bounded approved scope, purpose, time and audit |
| Facility public website | Optional later public surface | Public information and booking requests; never a direct route into protected records or automatically a confirmed appointment |
| Native staff/patient applications | Deferred until device/offline/task requirements justify them | Reuse domain contracts; each client still needs its own session, projection and disclosure checks |

These boundaries do not prescribe one deployment per row. Patient/partner/company surfaces must be reviewed before choosing shared or separate deployments and session audiences. One database project does not erase any boundary.

## Authentication choice for the first client

Keep login, logout, session recovery and sign-in return handling **inside the initial staff application**. Do not build a separate authentication application now. Use shared server authentication interfaces when a real consumer needs them; framework cookie/transport details stay out of healthcare domain models.

The verified authentication issuer/subject binds to a local actor through the existing [actor/auth-binding dictionary](../platform/access/dictionary.md). The actor's current authorised assignments determine what they can do. A login, email domain, editable profile role, legal-owner name or company support account does not grant hospital access. One human may be a doctor, a worker, an owner and a patient in separately scoped capacities.

Provider/session verification, cookies, callback/return validation, refresh and the protected database transport are implementation contracts to finish before scaffolding. This document chooses application ownership of authentication; it does not claim those mechanisms are implemented or choose a cross-application shared-cookie domain.

## Cross-application sign-in requirement

Jayant subsequently requested sign in once across separate apps. DEC-023 selects the [central entry and app-local session direction](../architecture/execution/sso-and-client-sessions.md), using the personal reference as evidence rather than copying its parent-domain cookie. Initial login remains inside staff web; introduce the real central entry when multiple actual clients need it, with an explicit origin/session cutover. One identity does not grant every app, business, patient or clinic capacity. Provider feasibility, session persistence and logout proof remain open; no additional app is created now.

## Context and application composition

```text
Staff browser
  -> Rikuj staff app: login, navigation, thin pages and request adapters
  -> trusted server: verified actor + current operating context
  -> owning domain query/command + shared access decision
  -> server-only persistence/file adapters
  -> one hosted Supabase project when provisioned and explicitly configured
```

The context selector in the sidebar selects an authorised working context. Business/facility/clinic-site choices can be simplified for a single-site clinic; they never manufacture a grant or silently select every site. The [organisation/scope model](../domains/organisation/operating-context-and-scope.md) defines what the choices mean.

Page key, path builder, title, breadcrumb, sidebar group and display-action requirements have one metadata owner in the application. Backend action requirements are enforced independently. Final route conventions are still a later contract; `apps/care/web` does not settle every page URL. Use the existing [page catalogue](navigation-and-page-catalogue.md) and [page/action mapping](page-record-mapping.md) rather than another competing inventory.

## Ownership and alternatives

| Choice considered | Decision and reason |
| --- | --- |
| Separate clinic and hospital apps now | Use one configurable staff app; both share registration, care and business records while optional services remain conditional |
| Separate app for every department or role | Use authorised workspaces within the same client; a different menu is not a new trust/deployment boundary |
| Staff and patient/company access as one generic role switch | Defer these clients and retain their distinct authority models; no impersonation by choosing a sidebar role |
| Separate auth application immediately | Start with auth in staff web; extract a shared client/application only when multiple actual clients justify its session/return/audience complexity |
| Copy the reference application's structure and business rules | Reuse boundary principles and existing component libraries; Rikuj's reviewed healthcare ownership and access contracts determine the product |

Domain packages own business rules and permitted data projections, platform packages own shared mechanisms, and adapters own provider-specific transport. No app imports another app's source. The [repository proposal](../architecture/repository-structure.md) remains responsible for the later concrete package graph.

## Paper acceptance checks

| ID | Case | Required result; not a runtime test |
| --- | --- | --- |
| APP-01 | One doctor-run clinic with reception work | One staff client, one simple working context and separate setup/reception/clinical duties; no forced ward or HR department |
| APP-02 | Hospital with two sites and a shared department | Same client and department context; each record/action still uses applicable site/resource permissions |
| APP-03 | Independent lab also uses Rikuj | Its own operating/data scope; hospital request sharing is explicit, not automatic patient identity/chart unification |
| APP-04 | Manager opens a dashboard | Only permitted population/fields; aggregate access does not imply clinical editing or identifiable export |
| APP-05 | Patient/helper or company support identity signs in | No staff authority unless a separate legitimate current assignment exists; deferred client functions stay unavailable |
| APP-06 | Actor changes site/business or their access is removed | Server re-evaluates current scope; prior patient state and cached projections cannot become the next context's data |

These cases exercise the clinic/hospital and separate-business requirements on paper. Runtime isolation, session handling and browser behaviour remain phase 2 onward. No application, user, project or database object was created for these examples.

[Business comparison](business-comparison.md) · [Initial access contract](../platform/access/initial-enforcement-contract.md) · [Implementation checklist](../product/implementation-checklist.md)
